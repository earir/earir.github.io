import { json, hashPassword, validUsername, readBody, createSession, dbMissing } from "./_lib.js";

export async function onRequestPost({ request, env }) {
  if (dbMissing(env)) return json({ error: "后端未开通" }, 503);
  const body = await readBody(request);
  if (!body) return json({ error: "请求格式不对" }, 400);
  const username = String(body.username || "").trim();
  const password = String(body.password || "");
  if (!validUsername(username) || !password) return json({ error: "用户名或密码不对" }, 400);

  const user = await env.DB.prepare(
    "SELECT id, username, pass_hash, salt FROM users WHERE username = ?"
  ).bind(username).first();
  // Same message for unknown user and wrong password (don't leak which usernames exist)
  if (!user) return json({ error: "用户名或密码不对" }, 401);
  const hash = await hashPassword(password, user.salt);
  if (hash !== user.pass_hash) return json({ error: "用户名或密码不对" }, 401);

  const session = await createSession(env, user.id);
  return json({ ok: true, username: user.username, token: session.token, expires_at: session.expires_at });
}
