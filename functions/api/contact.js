import { json, readBody } from "./_lib.js";

// Contact form: store in D1 first, then email via Cloudflare Email Sending
// REST API to the verified recipient (env RECIPIENT_EMAIL, never in code).
// Free plan: sending to a verified destination address is free.
// Required env: CF_ACCOUNT_ID, CF_EMAIL_TOKEN (secret), RECIPIENT_EMAIL.
// Optional env: CONTACT_FROM_EMAIL (default sun@earir.com),
//               TURNSTILE_SECRET_KEY (enables Turnstile check when set).

async function ensureTable(env) {
  await env.DB.prepare(
    `CREATE TABLE IF NOT EXISTS contact_messages (
       id INTEGER PRIMARY KEY AUTOINCREMENT,
       name TEXT NOT NULL,
       email TEXT NOT NULL,
       message TEXT NOT NULL,
       ip_hash TEXT,
       emailed INTEGER NOT NULL DEFAULT 0,
       created_at TEXT NOT NULL
     )`
  ).run();
}

async function ipHash(request) {
  const ip = request.headers.get("CF-Connecting-IP") || "unknown";
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(ip));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("").slice(0, 32);
}

export async function onRequestPost({ request, env }) {
  const body = await readBody(request);
  if (!body) return json({ error: "请求格式不对" }, 400);

  // Honeypot + too-fast submit: pretend success, store/send nothing.
  if (body.website || (body.startedAt && Date.now() - Number(body.startedAt) < 3000)) {
    return json({ success: true });
  }

  const name = String(body.name || "").trim().slice(0, 100);
  const email = String(body.email || "").trim().slice(0, 200);
  const message = String(body.message || "").trim().slice(0, 5000);
  if (!name || !message) return json({ error: "名字和留言不能为空" }, 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: "回复邮箱格式不对" }, 400);
  if (/(https?:\/\/|www\.)/i.test(message) && (message.match(/https?:\/\//gi) || []).length > 2) {
    return json({ error: "留言里链接太多了" }, 400);
  }

  // Optional Turnstile check, only when the secret is configured.
  if (env.TURNSTILE_SECRET_KEY) {
    const token = String(body.turnstileToken || "");
    let ok = false;
    if (token) {
      try {
        const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            secret: env.TURNSTILE_SECRET_KEY,
            response: token,
            remoteip: request.headers.get("CF-Connecting-IP") || undefined,
          }),
        });
        ok = (await r.json())?.success === true;
      } catch { ok = false; }
    }
    if (!ok) return json({ error: "验证没通过，刷新页面再试" }, 400);
  }

  let id = null;
  const hash = await ipHash(request);
  if (env.DB) {
    try {
      await ensureTable(env);
      // Rate limit: max 5 messages per IP hash per hour.
      const since = new Date(Date.now() - 3600e3).toISOString();
      const row = await env.DB.prepare(
        "SELECT COUNT(*) AS n FROM contact_messages WHERE ip_hash = ? AND created_at > ?"
      ).bind(hash, since).first();
      if (row && row.n >= 5) return json({ error: "留言太频繁了，过一会儿再试" }, 429);
      const res = await env.DB.prepare(
        "INSERT INTO contact_messages (name, email, message, ip_hash, created_at) VALUES (?, ?, ?, ?, ?)"
      ).bind(name, email, message, hash, new Date().toISOString()).run();
      id = res.meta?.last_row_id ?? null;
    } catch (e) {
      console.error("contact store failed", e);
    }
  }

  // Email notification via Cloudflare Email Sending REST API.
  let emailed = false;
  if (env.CF_ACCOUNT_ID && env.CF_EMAIL_TOKEN && env.RECIPIENT_EMAIL) {
    try {
      const r = await fetch(
        `https://api.cloudflare.com/client/v4/accounts/${env.CF_ACCOUNT_ID}/email/sending/send`,
        {
          method: "POST",
          headers: {
            "content-type": "application/json",
            Authorization: `Bearer ${env.CF_EMAIL_TOKEN}`,
          },
          body: JSON.stringify({
            from: { address: env.CONTACT_FROM_EMAIL || "sun@earir.com", name: "earir.com 留言" },
            to: env.RECIPIENT_EMAIL,
            reply_to: email,
            subject: `earir.com 新留言：${name}`,
            text: `名字：${name}\n回复邮箱：${email}\n\n${message}\n\n—— 来自 earir.com 联系方式表单`,
          }),
        }
      );
      const data = await r.json().catch(() => null);
      const accepted = [...(data?.result?.delivered ?? []), ...(data?.result?.queued ?? [])];
      emailed = r.ok && data?.success === true && accepted.length > 0;
      if (!emailed) console.error("contact email failed", r.status, JSON.stringify(data));
    } catch (e) {
      console.error("contact email error", e);
    }
    if (emailed && env.DB && id) {
      try {
        await env.DB.prepare("UPDATE contact_messages SET emailed = 1 WHERE id = ?").bind(id).run();
      } catch {}
    }
  }

  if (!id && !emailed) return json({ error: "留言没发出去，稍后再试，或直接发邮件到 sun@earir.com" }, 500);
  return json({ success: true, emailed });
}
