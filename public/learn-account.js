/* 每日学习统一账号：与心理测试、Python、英语、象棋同一账号（learn-token）。
   记录各游戏得分/对错/正确率，错题进错题本，同步到 D1 progress.records。
   用法：页面引入本脚本后 LearnAccount.record('word',{score,correct,wrong,mistakes:[{q,a,note}]})
         LearnAccount.syncSaves(['word-shooter-wrong']) 跨设备同步本地存档
         LearnAccount.mount(el) 在 /learn/ 显示登录/注册 + 成绩 + 错题本
   上次项目：进任一学习项目自动记为 lastProject（账号存云端、游客存本机），
   下次进 /learn/ 直接打开它；/learn/?stay=1 或本会话已自动打开过则停在列表选项目。 */
(function () {
  "use strict";
  var GAME_NAMES = {
    word: "🎯 单词行动", code: "💻 编程闯关", circuit: "⚡ 连电路",
    chem: "🧪 化学实验室", game: "🔤 英语词力竞技场", chess: "♟️ 国际象棋",
    study: "🧠 学习方法", python: "🐍 Python", notebook: "📓 Python 互动笔记本", livebook: "📖 活页课本", elixir: "💧 Elixir 互动笔记本", history: "🏮 历史音频", quiz: "🌸 心理测试", slow: "🐢 慢速英语",
    chinese: "🏮 诗文江湖", math: "🎯 数理竞技场"
  };
  var PROJECTS = {
    "/study/": "🧠 学习方法", "/learn/python/": "🐍 Python 单例项目",
    "/learn/livebook/": "📖 活页课本", "/learn/notebook/": "📓 Python 互动笔记本", "/learn/elixir/": "💧 Elixir 互动笔记本（体验版）",
    "/code-quest/": "💻 编程闯关", "/game/": "🔤 英语",
    "/word-shooter/": "🎯 单词行动", "/circuit/": "⚡ 是学霸就来连电路",
    "/chem-lab/": "🧪 互动化学实验室", "/chess/": "♟️ 国际象棋", "/learn/history-audio/": "🏮 历史音频", "/learn/slow-english/": "🐢 慢速英语",
    "/chinese-game/": "🏮 诗文江湖", "/math-game/": "🎯 数理竞技场", "/diagnose/": "🩺 查漏补缺", "/games/": "🎮 小游戏"
  };
  function lsGet(k) { try { return localStorage.getItem(k) || ""; } catch (e) { return ""; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function lsDel(k) { try { localStorage.removeItem(k); } catch (e) {} }
  function token() { return lsGet("learn-token"); }
  function user() { return lsGet("learn-current-user"); }
  function cacheKey() { return "learn-records-v1-" + (user() || "guest"); }
  function emptyRecords() { return { games: {}, mistakes: [], log: [], saves: {}, lastProject: null, updatedAt: "" }; }
  function loadLocal() {
    try {
      var r = JSON.parse(lsGet(cacheKey()) || "null");
      if (r && typeof r === "object") {
        r.games = r.games || {}; r.mistakes = r.mistakes || [];
        r.log = r.log || []; r.saves = r.saves || {};
        if (!r.lastProject || !PROJECTS[r.lastProject.href]) r.lastProject = null;
        return r;
      }
    } catch (e) {}
    return emptyRecords();
  }
  var records = loadLocal();
  var serverProgress = null;
  var pushTimer = null;

  function saveLocal() { lsSet(cacheKey(), JSON.stringify(records)); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function mergeRecords(a, b) {
    var out = emptyRecords();
    [a, b].forEach(function (r) {
      if (!r) return;
      Object.keys(r.games || {}).forEach(function (g) {
        var s = r.games[g] || {}, d = out.games[g] || { plays: 0, totalScore: 0, best: 0, correct: 0, wrong: 0, lastAt: "" };
        d.plays = Math.max(d.plays, +s.plays || 0);
        d.totalScore = Math.max(d.totalScore, +s.totalScore || 0);
        d.best = Math.max(d.best, +s.best || 0);
        d.correct = Math.max(d.correct, +s.correct || 0);
        d.wrong = Math.max(d.wrong, +s.wrong || 0);
        if ((s.lastAt || "") > d.lastAt) d.lastAt = s.lastAt;
        out.games[g] = d;
      });
      (r.mistakes || []).forEach(function (m) {
        if (!m || !m.q) return;
        var found = null;
        out.mistakes.forEach(function (x) { if (x.game === m.game && x.q === m.q) found = x; });
        if (found) {
          found.count = Math.max(found.count || 1, m.count || 1);
          if ((m.lastAt || "") > (found.lastAt || "")) { found.lastAt = m.lastAt; found.a = m.a; found.note = m.note; }
        } else out.mistakes.push({ game: m.game, q: m.q, a: m.a || "", note: m.note || "", count: m.count || 1, lastAt: m.lastAt || "" });
      });
      (r.log || []).forEach(function (l) {
        if (!l || !l.at) return;
        var dup = out.log.some(function (x) { return x.at === l.at && x.game === l.game; });
        if (!dup) out.log.push(l);
      });
      Object.keys(r.saves || {}).forEach(function (k) { out.saves[k] = r.saves[k]; });
      if (r.lastProject && PROJECTS[r.lastProject.href] &&
          (!out.lastProject || (r.lastProject.at || "") > (out.lastProject.at || ""))) {
        out.lastProject = { href: r.lastProject.href, title: r.lastProject.title || PROJECTS[r.lastProject.href], at: r.lastProject.at || "" };
      }
    });
    out.log.sort(function (x, y) { return x.at < y.at ? -1 : 1; });
    out.log = out.log.slice(-200);
    out.mistakes = out.mistakes.slice(-300);
    out.updatedAt = new Date().toISOString();
    return out;
  }

  function push() {
    if (!token()) return Promise.resolve(false);
    records.updatedAt = new Date().toISOString();
    saveLocal();
    return fetch("/api/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + token() },
      body: JSON.stringify({ records: records })
    }).then(function (r) { return r.ok; }).catch(function () { return false; });
  }
  function pushSoon() {
    saveLocal();
    if (pushTimer) clearTimeout(pushTimer);
    pushTimer = setTimeout(push, 800);
  }

  var readyPromise = null;
  function ready() {
    if (readyPromise) return readyPromise;
    if (!token()) { readyPromise = Promise.resolve(records); return readyPromise; }
    readyPromise = fetch("/api/progress", { headers: { Authorization: "Bearer " + token() } })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (data && data.progress) {
          serverProgress = data.progress;
          var guest = null;
          try { guest = JSON.parse(lsGet("learn-records-v1-guest") || "null"); } catch (e) {}
          records = mergeRecords(mergeRecords(records, guest), data.progress.records);
          saveLocal();
          push();
        }
        return records;
      })
      .catch(function () { return records; });
    return readyPromise;
  }

  function record(game, opts) {
    opts = opts || {};
    var now = new Date().toISOString();
    var g = records.games[game] || { plays: 0, totalScore: 0, best: 0, correct: 0, wrong: 0, lastAt: "" };
    if (!opts.noPlay) g.plays += 1;
    g.totalScore += +opts.score || 0;
    g.best = Math.max(g.best, +opts.score || 0);
    g.correct += +opts.correct || 0;
    g.wrong += +opts.wrong || 0;
    g.lastAt = now;
    records.games[game] = g;
    (opts.mistakes || []).forEach(function (m) {
      if (!m || !m.q) return;
      var found = null;
      records.mistakes.forEach(function (x) { if (x.game === game && x.q === m.q) found = x; });
      if (found) { found.count = (found.count || 1) + 1; found.a = m.a || found.a; found.note = m.note || found.note; found.lastAt = now; }
      else records.mistakes.push({ game: game, q: String(m.q), a: String(m.a || ""), note: String(m.note || ""), count: 1, lastAt: now });
    });
    records.mistakes = records.mistakes.slice(-300);
    if (!opts.noPlay) records.log.push({ game: game, score: +opts.score || 0, correct: +opts.correct || 0, wrong: +opts.wrong || 0, at: now });
    records.log = records.log.slice(-200);
    pushSoon();
  }

  function resolveMistake(game, q) {
    records.mistakes = records.mistakes.filter(function (x) { return !(x.game === game && x.q === q); });
    pushSoon();
  }

  /* 记住上次学习项目：本机立刻存（按账号分开，游客单独），登录账号再同步云端 */
  function setLastProject(href, title) {
    if (!PROJECTS[href]) return;
    records.lastProject = { href: href, title: title || PROJECTS[href], at: new Date().toISOString() };
    saveLocal();
    ready().then(function () { pushSoon(); });
  }
  function lastProject() { return records.lastProject; }
  function stayRequested() {
    try { return /[?&]stay=1(&|$)/.test(location.search); } catch (e) { return false; }
  }
  function resumeDone() {
    try { return sessionStorage.getItem("learn-resume-done") === "1"; } catch (e) { return false; }
  }
  function goLastProject() {
    var lp = records.lastProject;
    if (!lp || !PROJECTS[lp.href]) return false;
    try { sessionStorage.setItem("learn-resume-done", "1"); } catch (e) {}
    location.replace(lp.href);
    return true;
  }
  function continueHtml() {
    var lp = records.lastProject;
    if (!lp || !PROJECTS[lp.href]) return "";
    return '<div class="la-btns"><a class="la-continue" href="' + lp.href + '">▶ 继续上次：' +
      esc(lp.title || PROJECTS[lp.href]) + "</a></div>" +
      "<p>下次进入每日学习会自动打开它；想换项目直接选下面。</p>";
  }

  /* 跨设备同步游戏本地存档：登录后把云端存档写回本机（变化则刷新一次），之后本地变化上传 */
  function syncSaves(keys) {
    if (!token()) return;
    ready().then(function () {
      var changed = false;
      keys.forEach(function (k) {
        var cloud = records.saves[k];
        if (typeof cloud === "string" && cloud && cloud !== lsGet(k)) {
          var guard = "learn-sync-" + k;
          try {
            if (sessionStorage.getItem(guard) !== cloud) {
              sessionStorage.setItem(guard, cloud);
              lsSet(k, cloud);
              changed = true;
            }
          } catch (e) {}
        }
      });
      if (changed) { location.reload(); return; }
      keys.forEach(function (k) {
        var v = lsGet(k);
        if (v && records.saves[k] !== v) { records.saves[k] = v; pushSoon(); }
      });
    });
  }
  function saveLocalKey(k) {
    var v = lsGet(k);
    if (v) { records.saves[k] = v; pushSoon(); }
  }

  function auth(path, username, password) {
    return fetch(path, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: username, password: password })
    }).then(function (r) { return r.json().then(function (d) { return { ok: r.ok, data: d }; }); });
  }

  function statsRows() {
    var rows = [];
    Object.keys(records.games).forEach(function (g) {
      var s = records.games[g], tot = s.correct + s.wrong;
      rows.push({ name: GAME_NAMES[g] || g, plays: s.plays, best: s.best, total: s.totalScore,
        acc: tot ? Math.round(s.correct / tot * 100) + "%（对" + s.correct + "/错" + s.wrong + "）" : "—", lastAt: s.lastAt });
    });
    if (serverProgress) {
      if (serverProgress.game && serverProgress.game.modes) {
        var plays = 0, best = 0;
        Object.keys(serverProgress.game.modes).forEach(function (k) {
          plays += serverProgress.game.modes[k].plays || 0;
          best = Math.max(best, serverProgress.game.modes[k].best || 0);
        });
        if (plays && !records.games.game) rows.push({ name: GAME_NAMES.game, plays: plays, best: best, total: "—", acc: "错题 " + ((serverProgress.game.mistakes || []).length) + " 道", lastAt: serverProgress.game.updatedAt || "" });
      }
      if (serverProgress.chess && (serverProgress.chess.wins || serverProgress.chess.losses)) {
        var c = serverProgress.chess, tot2 = c.wins + c.losses + c.draws;
        rows.push({ name: GAME_NAMES.chess, plays: tot2, best: "难度 " + c.maxLevel, total: "胜" + c.wins + " 负" + c.losses + " 和" + c.draws,
          acc: tot2 ? Math.round(c.wins / tot2 * 100) + "% 胜率" : "—", lastAt: c.updatedAt || "" });
      }
      if (serverProgress.study && serverProgress.study.scores) {
        var scores = Object.values(serverProgress.study.scores);
        if (scores.length) rows.push({ name: GAME_NAMES.study, plays: scores.length + " 关", best: Math.max.apply(null, scores), total: scores.reduce(function (a, b) { return a + b; }, 0), acc: "—", lastAt: serverProgress.study.updatedAt || "" });
      }
      var lessons = Object.keys(serverProgress).filter(function (k) { return /^\d{1,3}$/.test(k); }).length;
      if (lessons) rows.push({ name: GAME_NAMES.python, plays: lessons + " 课完成", best: "—", total: "—", acc: "—", lastAt: "" });
      if (serverProgress.quiz && serverProgress.quiz.history && serverProgress.quiz.history.length) {
        rows.push({ name: GAME_NAMES.quiz, plays: serverProgress.quiz.history.length + " 套", best: "—", total: "—", acc: "—", lastAt: serverProgress.quiz.updatedAt || "" });
      }
    }
    return rows;
  }

  function allMistakes() {
    var list = records.mistakes.slice();
    if (serverProgress && serverProgress.game && Array.isArray(serverProgress.game.mistakes)) {
      serverProgress.game.mistakes.forEach(function (m) {
        var q = m.q || m.question || m.word || "";
        if (q) list.push({ game: "game", q: String(q), a: String(m.a || m.answer || m.meaning || ""), note: String(m.note || m.why || ""), count: m.count || m.n || 1, lastAt: m.at || "" });
      });
    }
    return list.sort(function (a, b) { return (b.lastAt || "") < (a.lastAt || "") ? -1 : 1; });
  }

  function mount(el) {
    if (!el) return;
    var style = document.createElement("style");
    style.textContent =
      ".la-box{background:rgba(255,255,255,.82);border:1px solid rgba(0,0,0,.08);border-radius:18px;padding:18px;margin:16px 0}" +
      ".la-form{display:flex;gap:10px;flex-wrap:wrap;margin:12px 0}" +
      ".la-form input{flex:1;min-width:160px;padding:14px;font-size:17px;border:1px solid #ccc;border-radius:12px}" +
      ".la-btns{display:flex;gap:10px;flex-wrap:wrap;margin:10px 0}" +
      ".la-btns button{min-height:52px;padding:12px 26px;font-size:17px;border-radius:999px;border:2px solid #f59e0b;background:#fff;cursor:pointer}" +
      ".la-btns button.la-primary{background:#f59e0b;color:#fff}" +
      ".la-msg{color:#b91c1c;min-height:22px}" +
      ".la-continue{display:inline-block;min-height:52px;line-height:52px;padding:0 26px;font-size:18px;font-weight:700;border-radius:999px;background:#f59e0b;color:#fff;text-decoration:none}" +
      ".la-table-wrap{overflow-x:auto}.la-table{width:100%;border-collapse:collapse;background:#fff;border-radius:12px;overflow:hidden}" +
      ".la-table th,.la-table td{padding:10px;border-bottom:1px solid #eee;text-align:left;font-size:15px;white-space:nowrap}" +
      ".la-entry{border-top:1px solid rgba(0,0,0,.08)}" +
      ".la-entry summary{cursor:pointer;list-style:none;font-size:19px;font-weight:700;padding:16px 4px;min-height:28px;-webkit-tap-highlight-color:transparent}" +
      ".la-entry summary::-webkit-details-marker{display:none}" +
      ".la-entry summary::after{content:'›';float:right;font-size:24px;line-height:1;color:#b45309;transition:transform .15s}" +
      ".la-entry[open] summary::after{transform:rotate(90deg)}" +
      ".la-entry-body{padding:2px 4px 14px}" +
      ".la-group h4{margin:14px 0 4px;font-size:17px}" +
      ".la-log,.la-mistakes{padding-left:20px;line-height:1.9;margin:6px 0}" +
      ".la-meta{color:#666;font-size:14px;margin-left:8px}" +
      ".la-mistakes button{min-height:40px;padding:6px 14px;border-radius:999px;border:1px solid #f59e0b;background:#fff;cursor:pointer}";
    document.head.appendChild(style);
    /* 下次进入直接进上次项目：本机有记录立刻跳；登录账号本机没有则等云端记录 */
    if (!stayRequested() && !resumeDone()) {
      if (goLastProject()) return;
      if (token()) {
        var settled = false;
        el.innerHTML = '<div class="la-box"><p>正在打开上次的学习项目…</p></div>';
        Promise.race([ready(), new Promise(function (res) { setTimeout(res, 3000); })]).then(function () {
          if (settled) return; settled = true;
          if (!goLastProject()) { render(); }
        });
        return;
      }
    }
    function render() {
      if (!token()) {
        el.innerHTML =
          '<div class="la-box"><h2>👤 登录 / 注册</h2>' +
          '<p>一个账号通用全部学习游戏和心理测试，成绩、正确率、错题都会记下来，换设备也不丢。</p>' + continueHtml() +
          '<div class="la-form"><input id="la-user" placeholder="用户名（2-20字）" autocomplete="username">' +
          '<input id="la-pass" type="password" placeholder="密码（至少6位）" autocomplete="current-password"></div>' +
          '<div class="la-btns"><button id="la-login" class="la-primary">登录</button>' +
          '<button id="la-reg">注册新账号</button></div><p id="la-msg" class="la-msg"></p></div>';
        var msg = el.querySelector("#la-msg");
        function go(path) {
          var u = el.querySelector("#la-user").value.trim();
          var p = el.querySelector("#la-pass").value;
          if (!u || !p) { msg.textContent = "先填用户名和密码"; return; }
          msg.textContent = "处理中…";
          auth(path, u, p).then(function (r) {
            if (!r.ok || !r.data.token) { msg.textContent = r.data.error || "失败了，再试一次"; return; }
            lsSet("learn-token", r.data.token);
            lsSet("learn-current-user", r.data.username || u);
            records = loadLocal();
            readyPromise = null;
            ready().then(function () {
              if (!stayRequested() && !resumeDone() && goLastProject()) return;
              render();
            });
          }).catch(function () { msg.textContent = "网络错误，稍后再试"; });
        }
        el.querySelector("#la-login").onclick = function () { go("/api/login"); };
        el.querySelector("#la-reg").onclick = function () { go("/api/register"); };
        return;
      }
      var rows = statsRows();
      var mistakes = allMistakes();
      var log = records.log.slice(-30).reverse();
      /* 错题按类型（游戏/科目）分组，组内保持最近错的在前 */
      var mistakeGroups = [];
      mistakes.forEach(function (m, i) {
        var key = m.game || "other";
        var grp = null;
        mistakeGroups.forEach(function (g) { if (g.key === key) grp = g; });
        if (!grp) { grp = { key: key, name: GAME_NAMES[key] || key, items: [] }; mistakeGroups.push(grp); }
        grp.items.push({ m: m, i: i });
      });
      /* 重新渲染时保留已点开的入口，不把用户正在看的内容收起来 */
      var openEntries = {};
      Array.prototype.forEach.call(el.querySelectorAll("details[data-entry][open]"), function (d) {
        openEntries[d.getAttribute("data-entry")] = true;
      });
      function entry(key, title, body) {
        return '<details class="la-entry" data-entry="' + key + '"' + (openEntries[key] ? " open" : "") +
          "><summary>" + title + '</summary><div class="la-entry-body">' + body + "</div></details>";
      }
      el.innerHTML =
        '<div class="la-box"><h2>👋 ' + esc(user()) + '</h2>' +
        '<p>已登录，全部学习游戏和心理测试共用这个账号，成绩自动记录。</p>' + continueHtml() +
        '<div class="la-btns"><button id="la-logout">退出登录</button></div>' +
        entry("stats", "📊 我的成绩",
          rows.length
            ? '<div class="la-table-wrap"><table class="la-table"><thead><tr><th>项目</th><th>次数</th><th>最高分</th><th>总分</th><th>正确率</th></tr></thead><tbody>' +
              rows.map(function (r) {
                return "<tr><td>" + esc(r.name) + "</td><td>" + esc(r.plays) + "</td><td>" + esc(r.best) + "</td><td>" + esc(r.total) + "</td><td>" + esc(r.acc) + "</td></tr>";
              }).join("") + "</tbody></table></div>"
            : "<p>还没有成绩，选一个游戏开始吧。</p>") +
        entry("log", "🕘 学习记录",
          log.length
            ? '<ul class="la-log">' + log.map(function (l) {
                return "<li>" + esc((l.at || "").slice(5, 16).replace("T", " ")) + " · 玩了 " + esc(GAME_NAMES[l.game] || l.game) +
                  " · 得分 " + l.score + " · 对 " + l.correct + " 错 " + l.wrong + "</li>";
              }).join("") + "</ul>"
            : "<p>还没有学习记录，选一个游戏开始吧。</p>") +
        entry("mistakes", "📕 错题本",
          mistakes.length
            ? mistakeGroups.map(function (grp) {
                return '<div class="la-group"><h4>' + esc(grp.name) + "</h4>" +
                  '<ul class="la-mistakes">' + grp.items.map(function (it) {
                    var m = it.m;
                    return "<li><b>" + esc(m.q) + "</b>" + (m.a ? " → " + esc(m.a) : "") +
                      '<span class="la-meta">错过 ' + (m.count || 1) + " 次" +
                      (m.note ? " · " + esc(m.note) : "") + "</span>" +
                      (m.game !== "game" ? ' <button data-resolve="' + it.i + '">已掌握</button>' : "") + "</li>";
                  }).join("") + "</ul></div>";
              }).join("")
            : "<p>错题本是空的，继续保持！</p>") +
        "</div>";
      el.querySelector("#la-logout").onclick = function () {
        lsDel("learn-token"); lsDel("learn-current-user");
        records = loadLocal(); serverProgress = null; readyPromise = null;
        render();
      };
      Array.prototype.forEach.call(el.querySelectorAll("[data-resolve]"), function (b) {
        b.onclick = function () {
          var m = mistakes[+b.getAttribute("data-resolve")];
          if (m) { resolveMistake(m.game, m.q); setTimeout(render, 50); }
        };
      });
    }
    render();
    ready().then(render);
  }

  /* 游戏页小提示：未登录时提醒先登录记成绩 */
  function badge() {
    if (token() || document.getElementById("la-badge")) return;
    var a = document.createElement("a");
    a.id = "la-badge";
    a.href = "/learn/";
    a.textContent = "👤 登录记成绩";
    a.style.cssText = "position:fixed;right:14px;bottom:76px;z-index:999;background:#f59e0b;color:#fff;" +
      "padding:12px 18px;border-radius:999px;font-size:16px;text-decoration:none;box-shadow:0 4px 14px rgba(0,0,0,.25)";
    document.body.appendChild(a);
  }

  window.LearnAccount = {
    user: user, token: token, ready: ready, record: record,
    resolveMistake: resolveMistake, syncSaves: syncSaves, saveLocalKey: saveLocalKey,
    mount: mount, badge: badge, records: function () { return records; },
    setLastProject: setLastProject, lastProject: lastProject
  };
  /* 在学习项目页里：自动把当前项目记为上次项目 */
  try {
    var path = location.pathname;
    if (path.slice(-1) !== "/") path += "/";
    if (PROJECTS[path]) setLastProject(path);
  } catch (e) {}
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { ready(); });
  else ready();
})();
