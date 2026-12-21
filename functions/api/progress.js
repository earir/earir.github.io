import { json, authUser, readBody, dbMissing } from "./_lib.js";

// progress.data is a shared JSON object:
//   numeric keys { "0": true, ... }  -> learn page lesson progress
//   "game" sub-object                -> English game progress (streak/mistakes/modes)
//   "study" sub-object               -> study-methods page (level scores/check-in days)
//   "chess" sub-object               -> chess page (difficulty level / record)
//   "python" sub-object              -> Python page (current lesson position)
// Each client only sends its own part; the server merges so none
// overwrites the others.

function cleanLearn(progress) {
  const clean = {};
  if (!progress || typeof progress !== "object" || Array.isArray(progress)) return null;
  for (const [k, v] of Object.entries(progress).slice(0, 200)) {
    if (/^\d{1,3}$/.test(k) && v === true) clean[k] = true;
  }
  return clean;
}

function cleanGame(game) {
  if (!game || typeof game !== "object" || Array.isArray(game)) return null;
  let text;
  try {
    text = JSON.stringify(game);
  } catch {
    return null;
  }
  if (!text || text.length > 60000) return null;
  const parsed = JSON.parse(text);
  const out = {};
  if (parsed.streak && typeof parsed.streak === "object") {
    out.streak = {
      streak: Math.max(0, Math.min(10000, Number(parsed.streak.streak) || 0)),
      last: String(parsed.streak.last || "").slice(0, 20),
    };
  }
  if (Array.isArray(parsed.mistakes)) out.mistakes = parsed.mistakes.slice(-60);
  if (parsed.modes && typeof parsed.modes === "object" && !Array.isArray(parsed.modes)) {
    out.modes = {};
    for (const [k, v] of Object.entries(parsed.modes).slice(0, 20)) {
      if (/^[a-z]{2,20}$/.test(k) && v && typeof v === "object") {
        out.modes[k] = {
          plays: Math.max(0, Number(v.plays) || 0),
          wins: Math.max(0, Number(v.wins) || 0),
          best: Math.max(0, Number(v.best) || 0),
          totalScore: Math.max(0, Number(v.totalScore) || 0),
          completed: Math.max(0, Number(v.completed) || 0),
        };
      }
    }
  }
  if (Array.isArray(parsed.mastered)) {
    out.mastered = parsed.mastered.filter((m) => typeof m === "string").slice(-200);
  }
  if (typeof parsed.updatedAt === "string") out.updatedAt = parsed.updatedAt.slice(0, 40);
  return out;
}

function cleanStudy(study) {
  if (!study || typeof study !== "object" || Array.isArray(study)) return null;
  const out = { scores: {}, unlocked: 1, days: [], goal: "", pomo: 0 };
  if (study.scores && typeof study.scores === "object" && !Array.isArray(study.scores)) {
    for (const [k, v] of Object.entries(study.scores).slice(0, 20)) {
      if (/^[1-9]\d?$/.test(k)) out.scores[k] = Math.max(0, Math.min(100, Math.round(Number(v) || 0)));
    }
  }
  out.unlocked = Math.max(1, Math.min(6, Math.round(Number(study.unlocked) || 1)));
  if (Array.isArray(study.days)) {
    out.days = [...new Set(study.days.filter((d) => typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d)))].sort().slice(-400);
  }
  if (typeof study.goal === "string") out.goal = study.goal.slice(0, 60);
  out.pomo = Math.max(0, Math.min(100000, Math.round(Number(study.pomo) || 0)));
  if (typeof study.updatedAt === "string") out.updatedAt = study.updatedAt.slice(0, 40);
  return out;
}

function cleanChess(chess) {
  if (!chess || typeof chess !== "object" || Array.isArray(chess)) return null;
  const clampLevel = (v) => Math.max(1, Math.min(5, Math.round(Number(v) || 1)));
  const out = {
    level: clampLevel(chess.level),
    maxLevel: clampLevel(chess.maxLevel),
    wins: Math.max(0, Math.min(100000, Math.round(Number(chess.wins) || 0))),
    losses: Math.max(0, Math.min(100000, Math.round(Number(chess.losses) || 0))),
    draws: Math.max(0, Math.min(100000, Math.round(Number(chess.draws) || 0))),
    tactics: Math.max(0, Math.min(12, Math.round(Number(chess.tactics) || 0))),
  };
  out.maxLevel = Math.max(out.maxLevel, out.level);
  if (typeof chess.updatedAt === "string") out.updatedAt = chess.updatedAt.slice(0, 40);
  return out;
}

function cleanQuiz(quiz) {
  if (!quiz || typeof quiz !== "object" || Array.isArray(quiz)) return null;
  const out = { history: [] };
  if (Array.isArray(quiz.history)) {
    out.history = quiz.history.slice(-500).filter(h=>h&&typeof h==="object").map(h=>({
      id: String(h.id||"").slice(0,20),
      date: String(h.date||"").slice(0,10),
      title: String(h.title||"").slice(0,60),
      result: String(h.result||"").slice(0,60),
      kw: Array.isArray(h.kw)?h.kw.slice(0,6).map(a=>String(a).slice(0,20)):[],
      answers: Array.isArray(h.answers)?h.answers.slice(0,10).map(a=>String(a).slice(0,80)):[],
      picks: Array.isArray(h.picks)?h.picks.slice(0,10).map(a=>Math.max(0,Math.min(3,Math.round(Number(a)||0)))):[],
      scores: Array.isArray(h.scores)?h.scores.slice(0,4).map(a=>Math.max(0,Math.min(20,Math.round(Number(a)||0)))):[],
      at: String(h.at||"").slice(0,40),
    }));
  }
  if (typeof quiz.roundStart === "string") out.roundStart = quiz.roundStart.slice(0, 40);
  if (typeof quiz.updatedAt === "string") out.updatedAt = quiz.updatedAt.slice(0, 40);
  return out;
}

function cleanPython(python) {
  if (!python || typeof python !== "object" || Array.isArray(python)) return null;
  const out = { current: Math.max(0, Math.min(999, Math.round(Number(python.current) || 0))) };
  if (typeof python.updatedAt === "string") out.updatedAt = python.updatedAt.slice(0, 40);
  return out;
}


function cleanRecords(rec) {
  if (!rec || typeof rec !== "object" || Array.isArray(rec)) return null;
  let text;
  try { text = JSON.stringify(rec); } catch { return null; }
  if (!text || text.length > 120000) return null;
  const num = (v, max) => Math.max(0, Math.min(max || 10000000, Math.round(Number(v) || 0)));
  const out = { games: {}, mistakes: [], log: [], saves: {} };
  if (rec.games && typeof rec.games === "object" && !Array.isArray(rec.games)) {
    for (const [k, v] of Object.entries(rec.games).slice(0, 20)) {
      if (/^[a-z]{2,20}$/.test(k) && v && typeof v === "object") {
        out.games[k] = { plays: num(v.plays), totalScore: num(v.totalScore), best: num(v.best),
          correct: num(v.correct), wrong: num(v.wrong), lastAt: String(v.lastAt || "").slice(0, 40) };
      }
    }
  }
  if (Array.isArray(rec.mistakes)) {
    out.mistakes = rec.mistakes.slice(-300).filter(m => m && typeof m === "object" && m.q).map(m => ({
      game: String(m.game || "").slice(0, 20), q: String(m.q).slice(0, 200),
      a: String(m.a || "").slice(0, 200), note: String(m.note || "").slice(0, 200),
      count: num(m.count, 10000) || 1, lastAt: String(m.lastAt || "").slice(0, 40),
    }));
  }
  if (Array.isArray(rec.log)) {
    out.log = rec.log.slice(-200).filter(l => l && typeof l === "object" && l.at).map(l => ({
      game: String(l.game || "").slice(0, 20), score: num(l.score),
      correct: num(l.correct), wrong: num(l.wrong), at: String(l.at).slice(0, 40),
    }));
  }
  if (rec.saves && typeof rec.saves === "object" && !Array.isArray(rec.saves)) {
    for (const [k, v] of Object.entries(rec.saves).slice(0, 20)) {
      if (/^[a-z0-9-]{3,40}$/.test(k) && typeof v === "string" && v.length <= 20000) out.saves[k] = v;
    }
  }
  if (rec.lastProject && typeof rec.lastProject === "object" &&
      /^\/(study|learn\/python|code-quest|game|word-shooter|circuit|chem-lab|chess)\/$/.test(String(rec.lastProject.href || ""))) {
    out.lastProject = { href: String(rec.lastProject.href),
      title: String(rec.lastProject.title || "").slice(0, 40),
      at: String(rec.lastProject.at || "").slice(0, 40) };
  }
  if (typeof rec.updatedAt === "string") out.updatedAt = rec.updatedAt.slice(0, 40);
  return out;
}

async function loadData(env, userId) {
  const row = await env.DB.prepare("SELECT data FROM progress WHERE user_id = ?").bind(userId).first();
  if (!row) return {};
  try {
    const data = JSON.parse(row.data || "{}");
    return data && typeof data === "object" && !Array.isArray(data) ? data : {};
  } catch {
    return {};
  }
}

export async function onRequestGet({ request, env }) {
  if (dbMissing(env)) return json({ error: "后端未开通" }, 503);
  const user = await authUser(request, env);
  if (!user) return json({ error: "未登录或登录已过期" }, 401);
  const data = await loadData(env, user.id);
  return json({ ok: true, username: user.username, progress: data });
}

export async function onRequestPost({ request, env }) {
  if (dbMissing(env)) return json({ error: "后端未开通" }, 503);
  const user = await authUser(request, env);
  if (!user) return json({ error: "未登录或登录已过期" }, 401);
  const body = await readBody(request);
  if (!body || (body.progress === undefined && body.game === undefined && body.study === undefined && body.chess === undefined && body.python === undefined && body.quiz === undefined && body.records === undefined)) {
    return json({ error: "进度格式不对" }, 400);
  }

  const existing = await loadData(env, user.id);
  const merged = {};

  if (body.progress !== undefined) {
    const learn = cleanLearn(body.progress);
    if (learn === null) return json({ error: "进度格式不对" }, 400);
    Object.assign(merged, learn);
  } else {
    for (const [k, v] of Object.entries(existing)) {
      if (/^\d{1,3}$/.test(k) && v === true) merged[k] = true;
    }
  }

  if (body.game !== undefined) {
    const game = cleanGame(body.game);
    if (game === null) return json({ error: "游戏进度格式不对" }, 400);
    merged.game = game;
  } else if (existing.game && typeof existing.game === "object") {
    merged.game = existing.game;
  }

  if (body.study !== undefined) {
    const study = cleanStudy(body.study);
    if (study === null) return json({ error: "学习进度格式不对" }, 400);
    merged.study = study;
  } else if (existing.study && typeof existing.study === "object") {
    merged.study = existing.study;
  }

  if (body.chess !== undefined) {
    const chess = cleanChess(body.chess);
    if (chess === null) return json({ error: "象棋进度格式不对" }, 400);
    merged.chess = chess;
  } else if (existing.chess && typeof existing.chess === "object") {
    merged.chess = existing.chess;
  }

  if (body.python !== undefined) {
    const python = cleanPython(body.python);
    if (python === null) return json({ error: "Python 进度格式不对" }, 400);
    merged.python = python;
  } else if (existing.python && typeof existing.python === "object") {
    merged.python = existing.python;
  }

  if (body.quiz !== undefined) {
    const quiz = cleanQuiz(body.quiz);
    if (quiz === null) return json({ error: "测验记录格式不对" }, 400);
    merged.quiz = quiz;
  } else if (existing.quiz && typeof existing.quiz === "object") {
    merged.quiz = existing.quiz;
  }

  if (body.records !== undefined) {
    const records = cleanRecords(body.records);
    if (records === null) return json({ error: "学习记录格式不对" }, 400);
    merged.records = records;
  } else if (existing.records && typeof existing.records === "object") {
    merged.records = existing.records;
  }

  await env.DB.prepare(
    "INSERT INTO progress (user_id, data, updated_at) VALUES (?, ?, ?) " +
    "ON CONFLICT(user_id) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at"
  ).bind(user.id, JSON.stringify(merged), new Date().toISOString()).run();
  return json({ ok: true, progress: merged });
}
