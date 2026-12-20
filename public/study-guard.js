/* 学习时长控制：学习方法页 + 英语游戏页共用，累计计时跨页合并。
   累计活跃使用 30 分钟弹休息提醒；40 分钟强制休息画面，倒计时 5 分钟后才能继续。
   进度由各页面自己自动保存（localStorage/云同步），休息回来接着玩。
   离开超过 20 分钟视为已休息，计时清零；刷新页面不重置。 */
(function () {
  "use strict";
  var KEY = "study-time-guard-v1";
  var REMIND = 30 * 60, FORCE = 40 * 60, REST = 5 * 60, GAP_RESET = 20 * 60;
  try {
    var t = JSON.parse(localStorage.getItem("study-guard-test") || "null");
    if (t) { REMIND = t.remind || REMIND; FORCE = t.force || FORCE; REST = t.rest || REST; }
  } catch (e) {}

  function load() {
    try {
      var s = JSON.parse(localStorage.getItem(KEY) || "null");
      if (s && typeof s === "object") return s;
    } catch (e) {}
    return { acc: 0, last: Date.now(), reminded: false, restEndsAt: 0 };
  }
  var S = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

  var now0 = Date.now();
  if (!S.restEndsAt && (now0 - (S.last || now0)) / 1000 > GAP_RESET) {
    S.acc = 0; S.reminded = false; // 离开够久，算休息过了
  }
  S.last = now0; save();

  /* ---------- UI ---------- */
  var css = document.createElement("style");
  css.textContent =
    "#sg-pill{position:fixed;left:16px;bottom:16px;z-index:9990;background:rgba(255,255,255,.88);backdrop-filter:blur(8px);" +
    "border:1.5px solid #cbd5e1;border-radius:999px;padding:9px 16px;font-size:15px;font-weight:700;color:#334155;" +
    "box-shadow:0 4px 16px rgba(0,0,0,.14);font-family:-apple-system,'PingFang SC','Microsoft YaHei',sans-serif}" +
    "#sg-pill b{color:#0e7490}" +
    ".sg-overlay{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;" +
    "padding:22px;font-family:-apple-system,'PingFang SC','Microsoft YaHei',sans-serif}" +
    "#sg-remind{background:rgba(15,23,42,.45)}" +
    "#sg-rest{background:linear-gradient(160deg,#0f3d4c,#0e7490 60%,#155e75);color:#fff;text-align:center}" +
    ".sg-card{background:#fff;border-radius:22px;padding:32px 30px;max-width:560px;width:100%;text-align:center;" +
    "box-shadow:0 18px 50px rgba(0,0,0,.3);color:#1f2937}" +
    ".sg-card h2{font-size:28px;margin:0 0 12px;letter-spacing:0;text-transform:none;color:#1a1d21}" +
    ".sg-card p{font-size:18px;line-height:1.8;margin:0 0 14px;color:#374151}" +
    ".sg-btns{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:18px}" +
    ".sg-btn{display:inline-flex;align-items:center;justify-content:center;min-height:58px;padding:13px 28px;border:none;" +
    "border-radius:14px;background:#0e7490;color:#fff;font-size:18px;font-weight:700;cursor:pointer}" +
    ".sg-btn.ghost{background:#fff;color:#0e7490;border:2px solid #0e7490}" +
    "#sg-rest .sg-ico{font-size:76px;line-height:1.15}" +
    "#sg-rest h2{font-size:34px;margin:8px 0 6px;color:#fff}" +
    "#sg-rest .sg-count{font-size:84px;font-weight:900;font-variant-numeric:tabular-nums;line-height:1.1;margin:10px 0}" +
    "#sg-rest .sg-tip{font-size:21px;line-height:1.8;opacity:.95;min-height:76px}" +
    "#sg-rest .sg-note{font-size:16px;opacity:.8;margin-top:14px}" +
    "#sg-continue{display:none;background:#fff;color:#0e7490;font-size:20px;padding:16px 38px;margin-top:18px}";
  document.head.appendChild(css);

  var pill = document.createElement("div");
  pill.id = "sg-pill";
  pill.title = "学习 30 分钟会提醒休息，40 分钟强制休息 5 分钟";
  document.body.appendChild(pill);

  var remindEl = null, restEl = null;
  function fmtMin(sec) { return Math.floor(sec / 60); }
  function renderPill() {
    pill.innerHTML = "⏱ 本轮已学 <b>" + fmtMin(S.acc) + "</b> 分钟";
    pill.style.display = S.restEndsAt ? "none" : "block";
  }

  function startRest() {
    S.restEndsAt = Date.now() + REST * 1000;
    save(); hideRemind(); showRest(); renderPill();
  }
  function showRemind() {
    if (remindEl) return;
    remindEl = document.createElement("div");
    remindEl.id = "sg-remind"; remindEl.className = "sg-overlay";
    remindEl.innerHTML =
      '<div class="sg-card"><div style="font-size:56px">👀</div>' +
      "<h2>已学习 30 分钟，休息一下</h2>" +
      "<p>看远处 20 秒放松眼睛，站起来走动走动，喝口水。<br>进度已自动保存，回来接着玩。</p>" +
      '<div class="sg-btns"><button class="sg-btn" id="sg-rest-now">休息 5 分钟</button>' +
      '<button class="sg-btn ghost" id="sg-later">知道了（40 分钟强制休息）</button></div></div>';
    document.body.appendChild(remindEl);
    document.getElementById("sg-rest-now").addEventListener("click", startRest);
    document.getElementById("sg-later").addEventListener("click", hideRemind);
  }
  function hideRemind() { if (remindEl) { remindEl.remove(); remindEl = null; } }

  var TIPS = [
    "👀 看向窗外最远的地方，让眼睛放松",
    "🚶 站起来走一圈，活动肩膀和脖子",
    "💧 喝口水，补充水分",
    "🤸 做几个伸展动作，活动手腕"
  ];
  function showRest() {
    if (restEl) return;
    restEl = document.createElement("div");
    restEl.id = "sg-rest"; restEl.className = "sg-overlay";
    restEl.innerHTML =
      "<div><div class=\"sg-ico\">🌿</div><h2>休息时间</h2>" +
      '<div class="sg-count" id="sg-count">5:00</div>' +
      '<div class="sg-tip" id="sg-tip">' + TIPS[0] + "</div>" +
      '<button class="sg-btn" id="sg-continue">休息好了，继续学习 →</button>' +
      '<div class="sg-note">进度已自动保存，休息回来接着玩 · 学满 40 分钟强制休息 5 分钟</div></div>';
    document.body.appendChild(restEl);
    document.getElementById("sg-continue").addEventListener("click", function () {
      S.acc = 0; S.reminded = false; S.restEndsAt = 0; S.last = Date.now(); save();
      if (restEl) { restEl.remove(); restEl = null; }
      renderPill();
    });
    updateRest();
  }
  function updateRest() {
    if (!restEl) return;
    var left = Math.max(0, Math.ceil((S.restEndsAt - Date.now()) / 1000));
    var c = document.getElementById("sg-count");
    if (c) c.textContent = Math.floor(left / 60) + ":" + ("0" + (left % 60)).slice(-2);
    var tip = document.getElementById("sg-tip");
    if (tip) tip.textContent = TIPS[Math.floor((REST - left) / 30) % TIPS.length];
    if (left <= 0) {
      var btn = document.getElementById("sg-continue");
      if (btn) btn.style.display = "inline-flex";
      if (c) c.textContent = "0:00";
      if (tip) tip.textContent = "休息完成，眼睛和身体都充好电了 ⚡";
    }
  }

  /* ---------- 计时 ---------- */
  function tick() {
    var now = Date.now();
    var elapsed = (now - S.last) / 1000;
    S.last = now;
    if (S.restEndsAt) { save(); updateRest(); return; }
    if (document.hidden) { save(); return; }
    if (elapsed > GAP_RESET) { S.acc = 0; S.reminded = false; }
    else S.acc += Math.min(elapsed, 10); // 设备休眠/卡顿不算学习时间
    save(); renderPill();
    if (S.acc >= FORCE) { startRest(); return; }
    if (S.acc >= REMIND && !S.reminded) { S.reminded = true; save(); showRemind(); }
  }
  renderPill();
  if (S.restEndsAt) showRest();
  setInterval(tick, 2000);
  document.addEventListener("visibilitychange", function () { S.last = Date.now(); save(); });
  window.addEventListener("beforeunload", save);
  window.StudyGuard = { state: function () { return S; }, tick: tick, startRest: startRest };
})();
