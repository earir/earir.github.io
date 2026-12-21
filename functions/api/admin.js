import { json, readBody, dbMissing } from "./_lib.js";

// Constant-time string compare
function safeEqual(a, b) {
  const ea = new TextEncoder().encode(String(a));
  const eb = new TextEncoder().encode(String(b));
  let diff = ea.length ^ eb.length;
  const len = Math.max(ea.length, eb.length);
  for (let i = 0; i < len; i++) diff |= (ea[i] || 0) ^ (eb[i] || 0);
  return diff === 0;
}

export async function onRequestPost({ request, env }) {
  if (dbMissing(env)) return json({ error: "后端未开通" }, 503);
  if (!env.ADMIN_PASSWORD) return json({ error: "管理员密码未设置（请在 Cloudflare 添加 ADMIN_PASSWORD）" }, 503);
  const body = await readBody(request);
  const password = (body && body.password) || request.headers.get("X-Admin-Password") || "";
  if (!password || !safeEqual(password, env.ADMIN_PASSWORD)) {
    return json({ error: "管理员密码不对" }, 401);
  }
  const rows = await env.DB.prepare(
    "SELECT u.id, u.username, u.created_at, p.data, p.updated_at FROM users u LEFT JOIN progress p ON p.user_id = u.id ORDER BY u.id ASC"
  ).all();
  const users = (rows.results || []).map((r) => {
    let done = 0; let quiz = []; let rec = null;
    try {
      const data = JSON.parse(r.data || "{}");
      done = Object.entries(data).filter(([k, v]) => /^\d{1,3}$/.test(k) && v === true).length;
      if (data.quiz && Array.isArray(data.quiz.history)) quiz = data.quiz.history;
      if (data.records && typeof data.records === "object") rec = data.records;
    } catch {}
    const quizDistinct = new Set(quiz.map((h) => h.id || h.title)).size;
    return { id: r.id, username: r.username, created_at: r.created_at, done_lessons: done, last_active: r.updated_at || null, quiz_count: quiz.length, quiz_distinct: quizDistinct, quiz_latest: quiz.length ? quiz[quiz.length-1] : null, quiz: quiz.slice(-50),
      records: rec ? {
        games: rec.games || {},
        mistakes_count: Array.isArray(rec.mistakes) ? rec.mistakes.length : 0,
        mistakes: Array.isArray(rec.mistakes) ? rec.mistakes.slice(-30) : [],
        recent_log: Array.isArray(rec.log) ? rec.log.slice(-10) : [],
      } : null };
  });
  return json({
    ok: true,
    total_users: users.length,
    latest_registered_at: users.length ? users[users.length - 1].created_at : null,
    users,
  });
}
