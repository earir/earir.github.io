import { json, hashPassword, randomHex, validUsername, validPassword, readBody, createSession, dbMissing } from "./_lib.js";

export async function onRequestPost({ request, env }) {
  if (dbMissing(env)) return json({ error: "后端未开通" }, 503);
  const body = await readBody(request);
  if (!body) return json({ error: "请求格式不对" }, 400);
  const username = String(body.username || "").trim();
  const password = String(body.password || "");
  if (!validUsername(username)) return json({ error: "用户名 2-20 位，字母/数字/下划线/中文" }, 400);
  if (!validPassword(password)) return json({ error: "密码至少 6 位" }, 400);

  const existing = await env.DB.prepare("SELECT id FROM users WHERE username = ?").bind(username).first();
  if (existing) return json({ error: "用户名已被注册，换一个或直接登录" }, 409);

  const salt = randomHex(16);
  const hash = await hashPassword(password, salt);
  let result;
  try {
    result = await env.DB.prepare(
      "INSERT INTO users (username, pass_hash, salt, created_at) VALUES (?, ?, ?, ?)"
    ).bind(username, hash, salt, new Date().toISOString()).run();
  } catch (e) {
    // unique constraint race
    return json({ error: "用户名已被注册，换一个或直接登录" }, 409);
  }
  const userId = result.meta.last_row_id;
  const session = await createSession(env, userId);
  return json({ ok: true, username, token: session.token, expires_at: session.expires_at });
}
