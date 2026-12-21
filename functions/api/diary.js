import { json, authUser, readBody, dbMissing } from "./_lib.js";

// Diary entries in their own D1 table (created on first use).
// Private by default: public=0 entries are only returned to their owner.
async function ensureTable(env) {
  await env.DB.prepare(
    "CREATE TABLE IF NOT EXISTS diary_entries (" +
    "id INTEGER PRIMARY KEY AUTOINCREMENT," +
    "user_id INTEGER NOT NULL REFERENCES users(id)," +
    "date TEXT NOT NULL, title TEXT NOT NULL DEFAULT '', body TEXT NOT NULL," +
    "mood TEXT NOT NULL DEFAULT '', weather TEXT NOT NULL DEFAULT ''," +
    "public INTEGER NOT NULL DEFAULT 0," +
    "created_at TEXT NOT NULL, updated_at TEXT NOT NULL)"
  ).run();
}

const FIELDS = "d.id, d.date, d.title, d.body, d.mood, d.weather, d.public, d.created_at, d.updated_at, u.username";

export async function onRequestGet({ request, env }) {
  if (dbMissing(env)) return json({ error: "后端未开通" }, 503);
  await ensureTable(env);
  const user = await authUser(request, env);
  let mine = [];
  if (user) {
    const r = await env.DB.prepare(
      `SELECT ${FIELDS} FROM diary_entries d JOIN users u ON u.id=d.user_id WHERE d.user_id=? ORDER BY d.date DESC, d.id DESC LIMIT 500`
    ).bind(user.id).all();
    mine = r.results || [];
  }
  const p = await env.DB.prepare(
    `SELECT ${FIELDS} FROM diary_entries d JOIN users u ON u.id=d.user_id WHERE d.public=1 ORDER BY d.date DESC, d.id DESC LIMIT 50`
  ).all();
  return json({ ok: true, username: user ? user.username : "", mine, public: p.results || [] });
}

function cleanEntry(b) {
  const date = String(b.date || "");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;
  const body = String(b.body || "").trim();
  if (!body || body.length > 20000) return null;
  return {
    date,
    title: String(b.title || "").trim().slice(0, 80),
    body,
    mood: String(b.mood || "").slice(0, 8),
    weather: String(b.weather || "").trim().slice(0, 20),
    public: b.public === true || b.public === 1 ? 1 : 0,
  };
}

export async function onRequestPost({ request, env }) {
  if (dbMissing(env)) return json({ error: "后端未开通" }, 503);
  await ensureTable(env);
  const user = await authUser(request, env);
  if (!user) return json({ error: "请先登录再写日记" }, 401);
  const body = await readBody(request);
  if (!body) return json({ error: "请求格式不对" }, 400);
  const now = new Date().toISOString();

  if (body.action === "delete") {
    const id = Math.round(Number(body.id) || 0);
    if (!id) return json({ error: "缺少日记编号" }, 400);
    await env.DB.prepare("DELETE FROM diary_entries WHERE id=? AND user_id=?").bind(id, user.id).run();
    return json({ ok: true });
  }

  const e = cleanEntry(body);
  if (!e) return json({ error: "日期或内容不对（内容不能为空）" }, 400);

  if (body.action === "update") {
    const id = Math.round(Number(body.id) || 0);
    if (!id) return json({ error: "缺少日记编号" }, 400);
    const r = await env.DB.prepare(
      "UPDATE diary_entries SET date=?, title=?, body=?, mood=?, weather=?, public=?, updated_at=? WHERE id=? AND user_id=?"
    ).bind(e.date, e.title, e.body, e.mood, e.weather, e.public, now, id, user.id).run();
    if (!r.meta || r.meta.changes === 0) return json({ error: "这篇日记不存在" }, 404);
    return json({ ok: true, id });
  }

  const r = await env.DB.prepare(
    "INSERT INTO diary_entries (user_id, date, title, body, mood, weather, public, created_at, updated_at) VALUES (?,?,?,?,?,?,?,?,?)"
  ).bind(user.id, e.date, e.title, e.body, e.mood, e.weather, e.public, now, now).run();
  return json({ ok: true, id: r.meta ? r.meta.last_row_id : null });
}
