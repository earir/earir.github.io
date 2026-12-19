import { json, authUser, readBody, dbMissing } from "./_lib.js";

export async function onRequestGet({ request, env }) {
  if (dbMissing(env)) return json({ error: "后端未开通" }, 503);
  const user = await authUser(request, env);
  if (!user) return json({ error: "未登录或登录已过期" }, 401);
  const row = await env.DB.prepare("SELECT data FROM progress WHERE user_id = ?").bind(user.id).first();
  let data = {};
  if (row) {
    try { data = JSON.parse(row.data || "{}"); } catch { data = {}; }
  }
  return json({ ok: true, username: user.username, progress: data });
}

export async function onRequestPost({ request, env }) {
  if (dbMissing(env)) return json({ error: "后端未开通" }, 503);
  const user = await authUser(request, env);
  if (!user) return json({ error: "未登录或登录已过期" }, 401);
  const body = await readBody(request);
  if (!body || typeof body.progress !== "object" || body.progress === null || Array.isArray(body.progress)) {
    return json({ error: "进度格式不对" }, 400);
  }
  // Only keep simple {lessonIndex: true} entries, cap size
  const clean = {};
  for (const [k, v] of Object.entries(body.progress).slice(0, 200)) {
    if (/^\d{1,3}$/.test(k) && v === true) clean[k] = true;
  }
  await env.DB.prepare(
    "INSERT INTO progress (user_id, data, updated_at) VALUES (?, ?, ?) " +
    "ON CONFLICT(user_id) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at"
  ).bind(user.id, JSON.stringify(clean), new Date().toISOString()).run();
  return json({ ok: true, progress: clean });
}
