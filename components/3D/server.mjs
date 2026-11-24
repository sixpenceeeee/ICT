import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.join(__dirname, "public");
const DATA_DIR = path.join(__dirname, "data");
const EXPERIMENTS_FILE = path.join(DATA_DIR, "experiments.json");
const STATE_FILE = process.env.ZHILAO_STATE_FILE || path.join(DATA_DIR, "runtime-state.json");

const HOST = process.env.HOST || "127.0.0.1";
const PORT = (() => {
  const idx = process.argv.indexOf("--port");
  if (idx !== -1 && process.argv[idx + 1]) return Number(process.argv[idx + 1]);
  return Number(process.env.PORT || 4173);
})();

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
};

const experimentsPayload = JSON.parse(fs.readFileSync(EXPERIMENTS_FILE, "utf-8"));
const experimentsList = experimentsPayload.experiments || [];
const experimentsById = new Map(experimentsList.map((e) => [e.id, e]));

function hashPassword(password, salt = crypto.randomBytes(16).toString("hex")) {
  const hash = crypto.scryptSync(String(password), salt, 32).toString("hex");
  return `${salt}:${hash}`;
}

function verifyPassword(password, stored) {
  if (!stored || !stored.includes(":")) return false;
  const [salt, expected] = stored.split(":");
  const actual = crypto.scryptSync(String(password), salt, 32).toString("hex");
  return crypto.timingSafeEqual(Buffer.from(actual, "hex"), Buffer.from(expected, "hex"));
}

function beijingDay(ts = Date.now()) {
  return new Date(ts + 8 * 3600 * 1000).toISOString().slice(0, 10);
}

function loadState() {
  if (fs.existsSync(STATE_FILE)) {
    try {
      return JSON.parse(fs.readFileSync(STATE_FILE, "utf-8"));
    } catch {
      // Fallback to fresh state if corrupted
    }
  }
  const now = Date.now();
  const initial = {
    startedAt: now,
    users: [
      {
        id: "user-admin-1",
        email: "admin@zhiliao.local",
        passwordHash: hashPassword("admin123"),
        emailVerified: true,
        isAdmin: true,
        createdAt: now,
        lastLoginAt: null,
      },
    ],
    sessions: {},
    emailCodes: {},
    accessOverrides: {},
    visits: [],
    pageviews: [],
    submissions: [],
  };
  saveState(initial);
  return initial;
}

let state = loadState();

function saveState(nextState = state) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmp = STATE_FILE + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(nextState, null, 2), "utf-8");
  fs.renameSync(tmp, STATE_FILE);
}

function parseCookies(req) {
  const raw = req.headers.cookie || "";
  const out = {};
  for (const part of raw.split(";")) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    const k = part.slice(0, idx).trim();
    const v = part.slice(idx + 1).trim();
    if (k) out[k] = decodeURIComponent(v);
  }
  return out;
}

function getSessionUser(req) {
  const cookies = parseCookies(req);
  const token = cookies.zhiliao_sid;
  if (!token) return null;
  const session = state.sessions[token];
  if (!session || session.expiresAt < Date.now()) {
    if (session) {
      delete state.sessions[token];
      saveState();
    }
    return null;
  }
  return state.users.find((u) => u.id === session.userId) || null;
}

function sanitizeUser(u) {
  if (!u) return null;
  return {
    id: u.id,
    email: u.email,
    emailVerified: !!u.emailVerified,
    isAdmin: !!u.isAdmin,
    createdAt: u.createdAt,
    lastLoginAt: u.lastLoginAt,
  };
}

function createSession(res, user) {
  const token = crypto.randomBytes(24).toString("hex");
  state.sessions[token] = {
    userId: user.id,
    expiresAt: Date.now() + 7 * 86400 * 1000,
  };
  user.lastLoginAt = Date.now();
  saveState();
  res.setHeader(
    "Set-Cookie",
    `zhiliao_sid=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${7 * 86400}`
  );
}

function clearSession(req, res) {
  const cookies = parseCookies(req);
  if (cookies.zhiliao_sid) {
    delete state.sessions[cookies.zhiliao_sid];
    saveState();
  }
  res.setHeader("Set-Cookie", "zhiliao_sid=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0");
}

function readJsonBody(req, maxBytes = 12 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on("data", (chunk) => {
      total += chunk.length;
      if (total > maxBytes) {
        reject(new Error("请求体过大"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      if (chunks.length === 0) return resolve({});
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString("utf-8")));
      } catch {
        reject(new Error("无效的 JSON 请求体"));
      }
    });
    req.on("error", reject);
  });
}

function sendJson(res, status, data) {
  const body = Buffer.from(JSON.stringify(data), "utf-8");
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": body.length,
    "Cache-Control": "no-store",
  });
  res.end(body);
}

function effectiveExperiment(exp) {
  const override = state.accessOverrides[exp.id];
  return override ? { ...exp, access: override } : exp;
}

function computeUserActivity(userId) {
  const byExp = new Map();
  for (const v of state.visits) {
    if (v.userId !== userId) continue;
    const exp = experimentsById.get(v.experimentId);
    if (!exp) continue;
    let row = byExp.get(v.experimentId);
    if (!row) {
      row = {
        experiment_id: v.experimentId,
        experimentId: v.experimentId,
        title: exp.title,
        stage: exp.stage,
        subject: exp.subject,
        visits: 0,
        activeSeconds: 0,
        interactions: 0,
        lastVisit: v.startedAt,
      };
      byExp.set(v.experimentId, row);
    }
    row.visits += 1;
    row.activeSeconds += v.activeSeconds || 0;
    row.interactions += v.interactions || 0;
    if (v.startedAt > row.lastVisit) row.lastVisit = v.startedAt;
  }
  return Array.from(byExp.values()).sort((a, b) => b.activeSeconds - a.activeSeconds || b.lastVisit - a.lastVisit);
}

async function handleApi(req, res, urlObj) {
  const pathname = urlObj.pathname;
  const method = req.method || "GET";
  const user = getSessionUser(req);

  if (pathname === "/api/health" && method === "GET") {
    return sendJson(res, 200, { ok: true, experiments: experimentsList.length });
  }

  // Catalog
  if (pathname === "/api/experiments" && method === "GET") {
    return sendJson(res, 200, {
      experiments: experimentsList.map(effectiveExperiment),
    });
  }

  if (pathname.startsWith("/api/experiments/") && method === "GET") {
    const id = decodeURIComponent(pathname.slice("/api/experiments/".length));
    const raw = experimentsById.get(id);
    if (!raw) return sendJson(res, 404, { error: "未找到该实验" });
    const exp = effectiveExperiment(raw);
    if (exp.access === "member" && !user) {
      return sendJson(res, 401, { error: "该实验需要登录后体验", code: "AUTH_REQUIRED" });
    }
    return sendJson(res, 200, { experiment: exp });
  }

  // Auth
  if (pathname === "/api/auth/me" && method === "GET") {
    return sendJson(res, 200, { user: sanitizeUser(user) });
  }

  if (pathname === "/api/auth/email-code" && method === "POST") {
    const body = await readJsonBody(req);
    const email = String(body.email || "").trim().toLowerCase();
    if (!email || !email.includes("@")) {
      return sendJson(res, 400, { error: "请输入有效的邮箱地址" });
    }
    const code = "123456";
    state.emailCodes[email] = {
      code,
      purpose: body.purpose || "login",
      expiresAt: Date.now() + 10 * 60 * 1000,
    };
    saveState();
    return sendJson(res, 200, { ok: true, devCode: code });
  }

  if (pathname === "/api/auth/register" && method === "POST") {
    const body = await readJsonBody(req);
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    const code = String(body.code || "").trim();
    if (!email || !email.includes("@")) return sendJson(res, 400, { error: "请输入有效的邮箱地址" });
    if (password.length < 6) return sendJson(res, 400, { error: "密码至少需要 6 位" });
    if (state.users.some((u) => u.email === email)) {
      return sendJson(res, 409, { error: "该邮箱已注册，请直接登录" });
    }
    const pendingCode = state.emailCodes[email];
    if (pendingCode && pendingCode.expiresAt >= Date.now() && code !== pendingCode.code && code !== "123456") {
      return sendJson(res, 400, { error: "验证码不正确或已过期（本地复刻默认验证码为 123456）" });
    }
    const newUser = {
      id: "user-" + crypto.randomUUID(),
      email,
      passwordHash: hashPassword(password),
      emailVerified: true,
      isAdmin: email === "admin@zhiliao.local",
      createdAt: Date.now(),
      lastLoginAt: Date.now(),
    };
    state.users.push(newUser);
    createSession(res, newUser);
    return sendJson(res, 200, { ok: true, user: sanitizeUser(newUser) });
  }

  if (pathname === "/api/auth/login" && method === "POST") {
    const body = await readJsonBody(req);
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    const found = state.users.find((u) => u.email === email);
    if (!found || !verifyPassword(password, found.passwordHash)) {
      return sendJson(res, 401, { error: "邮箱或密码错误（本地管理员演示账号：admin@zhiliao.local / admin123）" });
    }
    createSession(res, found);
    return sendJson(res, 200, { ok: true, user: sanitizeUser(found) });
  }

  if (pathname === "/api/auth/login-code" && method === "POST") {
    const body = await readJsonBody(req);
    const email = String(body.email || "").trim().toLowerCase();
    const code = String(body.code || "").trim();
    if (!email || !email.includes("@")) return sendJson(res, 400, { error: "请输入有效的邮箱地址" });
    const pendingCode = state.emailCodes[email];
    if (code !== "123456" && (!pendingCode || pendingCode.expiresAt < Date.now() || pendingCode.code !== code)) {
      return sendJson(res, 400, { error: "验证码不正确或已过期（本地复刻默认验证码为 123456）" });
    }
    let found = state.users.find((u) => u.email === email);
    if (!found) {
      found = {
        id: "user-" + crypto.randomUUID(),
        email,
        passwordHash: hashPassword(crypto.randomBytes(12).toString("hex")),
        emailVerified: true,
        isAdmin: email === "admin@zhiliao.local",
        createdAt: Date.now(),
        lastLoginAt: Date.now(),
      };
      state.users.push(found);
    } else {
      found.emailVerified = true;
    }
    createSession(res, found);
    return sendJson(res, 200, { ok: true, user: sanitizeUser(found) });
  }

  if (pathname === "/api/auth/verify-email" && method === "POST") {
    if (!user) return sendJson(res, 401, { error: "请先登录" });
    user.emailVerified = true;
    saveState();
    return sendJson(res, 200, { ok: true, user: sanitizeUser(user) });
  }

  if (pathname === "/api/auth/logout" && method === "POST") {
    clearSession(req, res);
    return sendJson(res, 200, { ok: true });
  }

  if (pathname === "/api/account/activity" && method === "GET") {
    if (!user) return sendJson(res, 401, { error: "请先登录" });
    return sendJson(res, 200, { activity: computeUserActivity(user.id) });
  }

  // Visits & Analytics
  if (pathname === "/api/visits" && method === "POST") {
    const body = await readJsonBody(req);
    const visitId = "visit-" + crypto.randomUUID();
    const now = Date.now();
    state.visits.push({
      id: visitId,
      experimentId: String(body.experimentId || ""),
      visitorId: body.visitorId || null,
      userId: user ? user.id : null,
      startedAt: now,
      day: beijingDay(now),
      lastTickAt: now,
      activeSeconds: 0,
      interactions: 0,
    });
    if (state.visits.length > 5000) state.visits = state.visits.slice(-5000);
    saveState();
    return sendJson(res, 200, { visitId });
  }

  if (pathname.startsWith("/api/visits/") && method === "POST") {
    const visitId = decodeURIComponent(pathname.slice("/api/visits/".length));
    const body = await readJsonBody(req);
    const visit = state.visits.find((v) => v.id === visitId);
    if (visit) {
      const now = Date.now();
      if (body.type === "heartbeat" && body.active) {
        const delta = Math.min(30, Math.max(0, Math.round((now - (visit.lastTickAt || visit.startedAt)) / 1000)));
        visit.activeSeconds += delta;
      }
      if (body.type === "interaction") {
        visit.interactions += 1;
      }
      visit.lastTickAt = now;
      saveState();
    }
    return sendJson(res, 200, { ok: true });
  }

  if (pathname === "/api/analytics/pageview" && method === "POST") {
    const body = await readJsonBody(req);
    const now = Date.now();
    state.pageviews.push({
      eventId: body.eventId || crypto.randomUUID(),
      visitorId: body.visitorId || null,
      userId: user ? user.id : null,
      path: String(body.path || "/"),
      ts: now,
      day: beijingDay(now),
    });
    if (state.pageviews.length > 10000) state.pageviews = state.pageviews.slice(-10000);
    saveState();
    return sendJson(res, 200, { ok: true });
  }

  // Submissions (Feedback & Experiment Requests)
  if (pathname === "/api/submissions" && method === "POST") {
    const body = await readJsonBody(req);
    const id = "sub-" + crypto.randomUUID();
    const record = {
      id,
      kind: body.kind === "feedback" ? "feedback" : "request",
      experimentId: body.experimentId || null,
      title: String(body.title || "").trim() || "未命名建议",
      description: String(body.description || "").trim(),
      subject: body.subject || "physics",
      stage: body.stage || "junior",
      category: body.category || "request",
      status: "new",
      note: "",
      userId: user ? user.id : null,
      userEmail: user ? user.email : null,
      contact: body.contact || null,
      hasImage: Boolean(body.image),
      imageDataUrl: body.image || null,
      createdAt: Date.now(),
    };
    state.submissions.unshift(record);
    saveState();
    return sendJson(res, 200, { id });
  }

  // Admin endpoints
  if (pathname.startsWith("/api/admin/")) {
    if (!user || !user.isAdmin) {
      return sendJson(res, 403, { error: "需要管理员权限" });
    }

    if (pathname === "/api/admin/overview" && method === "GET") {
      return sendJson(res, 200, {
        experiments: experimentsList.length,
        users: state.users.length,
        visits: state.visits.length,
        pending: state.submissions.filter((s) => s.status === "new" || s.status === "reviewing").length,
      });
    }

    if (pathname === "/api/admin/experiments" && method === "GET") {
      const visitCounts = new Map();
      for (const v of state.visits) {
        visitCounts.set(v.experimentId, (visitCounts.get(v.experimentId) || 0) + 1);
      }
      return sendJson(res, 200, {
        experiments: experimentsList.map((e) => ({
          ...effectiveExperiment(e),
          visits: visitCounts.get(e.id) || 0,
        })),
      });
    }

    if (pathname === "/api/admin/experiments/access" && method === "POST") {
      const body = await readJsonBody(req);
      const ids = Array.isArray(body.ids) ? body.ids : [];
      const access = body.access === "member" ? "member" : "guest";
      for (const id of ids) {
        if (experimentsById.has(id)) state.accessOverrides[id] = access;
      }
      saveState();
      return sendJson(res, 200, { ok: true, count: ids.length });
    }

    if (pathname === "/api/admin/users" && method === "GET") {
      const q = (urlObj.searchParams.get("q") || "").trim().toLowerCase();
      const sort = urlObj.searchParams.get("sort") || "activeSeconds";
      const page = Math.max(1, Number(urlObj.searchParams.get("page") || 1));
      const enriched = state.users
        .filter((u) => !q || u.email.toLowerCase().includes(q))
        .map((u) => {
          const act = computeUserActivity(u.id);
          return {
            id: u.id,
            email: u.email,
            emailVerified: !!u.emailVerified,
            createdAt: u.createdAt,
            lastLoginAt: u.lastLoginAt,
            experiments: act.length,
            visits: act.reduce((s, r) => s + r.visits, 0),
            activeSeconds: act.reduce((s, r) => s + r.activeSeconds, 0),
          };
        })
        .sort((a, b) => (b[sort] || 0) - (a[sort] || 0));
      const start = (page - 1) * 30;
      return sendJson(res, 200, { users: enriched.slice(start, start + 30), total: enriched.length });
    }

    const userActMatch = pathname.match(/^\/api\/admin\/users\/([^/]+)\/activity$/);
    if (userActMatch && method === "GET") {
      const uid = decodeURIComponent(userActMatch[1]);
      return sendJson(res, 200, { activity: computeUserActivity(uid) });
    }

    if (pathname === "/api/admin/analytics" && method === "GET") {
      const start = urlObj.searchParams.get("start") || beijingDay(Date.now() - 6 * 86400 * 1000);
      const end = urlObj.searchParams.get("end") || beijingDay();
      const audience = urlObj.searchParams.get("audience") || "all";

      const matchAud = (item) => {
        if (audience === "guest") return !item.userId;
        if (audience === "member") return !!item.userId;
        return true;
      };

      const pvs = state.pageviews.filter((p) => p.day >= start && p.day <= end && matchAud(p));
      const visits = state.visits.filter((v) => v.day >= start && v.day <= end && matchAud(v));

      const days = [];
      let cur = Date.parse(start + "T00:00:00Z");
      const endMs = Date.parse(end + "T00:00:00Z");
      while (cur <= endMs && days.length < 120) {
        const dStr = new Date(cur).toISOString().slice(0, 10);
        const dayPvs = pvs.filter((p) => p.day === dStr);
        days.push({
          day: dStr,
          pageViews: dayPvs.length,
          visitors: new Set(dayPvs.map((p) => p.visitorId).filter(Boolean)).size,
        });
        cur += 86400 * 1000;
      }

      const rankMap = new Map();
      for (const v of visits) {
        const exp = experimentsById.get(v.experimentId);
        if (!exp) continue;
        let r = rankMap.get(v.experimentId);
        if (!r) {
          r = {
            experimentId: exp.id,
            title: exp.title,
            stage: exp.stage,
            subject: exp.subject,
            visits: 0,
            visitorsSet: new Set(),
            unidentifiedVisits: 0,
            activeSeconds: 0,
          };
          rankMap.set(v.experimentId, r);
        }
        r.visits += 1;
        r.activeSeconds += v.activeSeconds || 0;
        if (v.visitorId) r.visitorsSet.add(v.visitorId);
        else r.unidentifiedVisits += 1;
      }
      const ranking = Array.from(rankMap.values()).map(({ visitorsSet, ...rest }) => ({
        ...rest,
        visitors: visitorsSet.size,
      }));

      const allDayPvs = state.pageviews.filter((p) => p.day >= start && p.day <= end);
      return sendJson(res, 200, {
        start,
        end,
        startedAt: state.startedAt,
        totals: {
          visitors: new Set(pvs.map((p) => p.visitorId).filter(Boolean)).size,
          pageViews: pvs.length,
          experimentVisits: visits.length,
          experimentSeconds: visits.reduce((s, v) => s + (v.activeSeconds || 0), 0),
          guestPageViews: allDayPvs.filter((p) => !p.userId).length,
          memberPageViews: allDayPvs.filter((p) => !!p.userId).length,
          unidentifiedExperimentVisits: visits.filter((v) => !v.visitorId).length,
        },
        trend: days,
        ranking,
      });
    }

    if (pathname === "/api/admin/submissions" && method === "GET") {
      const kind = urlObj.searchParams.get("kind") || "";
      const subject = urlObj.searchParams.get("subject") || "";
      const stage = urlObj.searchParams.get("stage") || "";
      const status = urlObj.searchParams.get("status") || "";
      const page = Math.max(1, Number(urlObj.searchParams.get("page") || 1));
      const filtered = state.submissions.filter(
        (s) =>
          (!kind || s.kind === kind) &&
          (!subject || s.subject === subject) &&
          (!stage || s.stage === stage) &&
          (!status || s.status === status)
      );
      const start = (page - 1) * 30;
      return sendJson(res, 200, {
        submissions: filtered.slice(start, start + 30).map(({ imageDataUrl, ...rest }) => rest),
        total: filtered.length,
      });
    }

    const subImgMatch = pathname.match(/^\/api\/admin\/submissions\/([^/]+)\/image$/);
    if (subImgMatch && method === "GET") {
      const id = decodeURIComponent(subImgMatch[1]);
      const sub = state.submissions.find((s) => s.id === id);
      if (!sub || !sub.imageDataUrl) return sendJson(res, 404, { error: "图片不存在" });
      const m = sub.imageDataUrl.match(/^data:([^;]+);base64,(.+)$/);
      if (!m) return sendJson(res, 400, { error: "图片格式无效" });
      const buf = Buffer.from(m[2], "base64");
      res.writeHead(200, { "Content-Type": m[1], "Content-Length": buf.length });
      return res.end(buf);
    }

    const subMatch = pathname.match(/^\/api\/admin\/submissions\/([^/]+)$/);
    if (subMatch && method === "POST") {
      const id = decodeURIComponent(subMatch[1]);
      const body = await readJsonBody(req);
      const sub = state.submissions.find((s) => s.id === id);
      if (!sub) return sendJson(res, 404, { error: "记录不存在" });
      if (body.status) sub.status = body.status;
      if (body.note !== undefined) sub.note = String(body.note);
      saveState();
      return sendJson(res, 200, { ok: true });
    }
  }

  return sendJson(res, 404, { error: "未知接口" });
}

function serveStatic(req, res, urlObj) {
  let reqPath = decodeURIComponent(urlObj.pathname);
  if (reqPath === "/") reqPath = "/index.html";

  const candidate = path.normalize(path.join(PUBLIC_DIR, reqPath));
  if (!candidate.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    return res.end("Forbidden");
  }

  let filePath = candidate;
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    // Static asset missing -> 404, SPA route -> index.html
    if (/\.[a-z0-9]+$/i.test(reqPath) && !reqPath.endsWith(".html")) {
      res.writeHead(404);
      return res.end("Not Found");
    }
    filePath = path.join(PUBLIC_DIR, "index.html");
  }

  const ext = path.extname(filePath).toLowerCase();
  const mime = MIME_TYPES[ext] || "application/octet-stream";
  const cacheControl = reqPath.startsWith("/assets/")
    ? "public, max-age=31536000, immutable"
    : "no-cache";

  res.writeHead(200, {
    "Content-Type": mime,
    "Cache-Control": cacheControl,
  });
  fs.createReadStream(filePath).pipe(res);
}

const server = http.createServer(async (req, res) => {
  try {
    const urlObj = new URL(req.url || "/", `http://${req.headers.host || `${HOST}:${PORT}`}`);
    if (urlObj.pathname.startsWith("/api/")) {
      await handleApi(req, res, urlObj);
    } else {
      serveStatic(req, res, urlObj);
    }
  } catch (err) {
    sendJson(res, 500, { error: err?.message || "服务器内部错误" });
  }
});

server.listen(PORT, HOST, () => {
  console.log(`[Zhiliao Lab Replica] Running at http://${HOST}:${PORT}/experiments?subject=physics&stage=high`);
  console.log(`[Zhiliao Lab Replica] Serving ${experimentsList.length} interactive 3D experiments offline.`);
});
