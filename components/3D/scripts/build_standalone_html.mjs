/**
 * build_standalone_html.mjs — 将 3D/components/ 全部 286 个独立器材 + 143 套完整实验
 * 与内置 Three.js / React / 地理贴图 / 心脏 Worker / CSS 打包为单一自包含 HTML 文件：
 *   D:\codeplus\ICT\3D\components\gallery-standalone.html
 *
 * 特点：可直接通过 Windows 资源管理器鼠标双击打开（file:// 协议零 CORS 拦截、零外部依赖、零 HTTP 服务）。
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const eduRequire = createRequire("file:///D:/codeplus/ICT/code/eduforge/node_modules/.pnpm/node_modules/pkg.json");
const esbuild = eduRequire("esbuild");

const ROOT = path.resolve("D:/codeplus/ICT/3D");
const COMP_DIR = path.join(ROOT, "components");
const OUT_HTML = path.join(COMP_DIR, "gallery-standalone.html");

export async function buildStandaloneHtml() {
  const catalog = JSON.parse(fs.readFileSync(path.join(COMP_DIR, "catalog.json"), "utf8"));
  const appCatalog = JSON.parse(fs.readFileSync(path.join(COMP_DIR, "apparatus/catalog.json"), "utf8"));
  const cssText = fs.readFileSync(path.join(COMP_DIR, "_shared/lab-workspace.css"), "utf8");

  // 1. 内联全部静态二进制与 Worker 资源，规避 file:// 下 fetch / crossOrigin / Worker CORS 限制
  const inlineAssets = {};
  for (const rel of [
    "geography/earth-day.jpg",
    "geography/lroc-color.jpg",
    "geography/lola-relief.jpg",
    "geography/moon-nearside.jpg",
  ]) {
    const abs = path.join(COMP_DIR, "_shared/assets", rel);
    const b64 = fs.readFileSync(abs).toString("base64");
    inlineAssets[rel] = { dataUrl: "data:image/jpeg;base64," + b64 };
  }
  const workerRel = "assets/heart-volume.worker-DbPF_SIE.js";
  const workerCode = fs.readFileSync(path.join(COMP_DIR, "_shared/assets", workerRel), "utf8");
  inlineAssets[workerRel] = { blobWorker: true, code: workerCode };

  // 2. 构造纯静态导入全部 286 个器材与 143 个实验的打包入口（避免 IIFE 内动态 import() 在 file:// 失败）
  const appImports = appCatalog.apparatus
    .map((a, i) => `import * as app_${i} from "./apparatus/${a.id}/index.js";`)
    .join("\n");
  const appMapEntries = appCatalog.apparatus
    .map((a, i) => `  ${JSON.stringify(a.id)}: app_${i},`)
    .join("\n");

  const expImports = catalog.experiments
    .map((e, i) => `import * as exp_${i} from "./experiments/${e.subject}/${e.sceneId}/index.js";`)
    .join("\n");
  const expMapEntries = catalog.experiments
    .map((e, i) => `  ${JSON.stringify(e.sceneId)}: exp_${i},`)
    .join("\n");

  const virtualEntry = `
import {
  Viewport3D,
  mountExperiment,
  mountApparatus,
  ensureWorkspaceStyles,
  React,
  createRoot,
} from "./_shared/runtime.js";
import { APPARATUS_CATALOG, listApparatus } from "./apparatus/index.js";
import { catalog, listExperiments } from "./index.js";

${appImports}
${expImports}

const APPARATUS_MODULES = {
${appMapEntries}
};

const EXPERIMENT_MODULES = {
${expMapEntries}
};

export function loadApparatusSync(id) {
  const mod = APPARATUS_MODULES[id];
  if (!mod) throw new Error("Unknown apparatus component: " + id);
  return mod;
}

export function mountApparatusById(id, container, options = {}) {
  const mod = loadApparatusSync(id);
  return mod.mount(container, options);
}

export function loadExperimentSync(sceneId) {
  const mod = EXPERIMENT_MODULES[sceneId];
  if (!mod) throw new Error("Unknown experiment component: " + sceneId);
  return mod;
}

export function mountById(sceneId, container, options = {}) {
  const mod = loadExperimentSync(sceneId);
  return mod.mount(container, options);
}

const api = {
  catalog,
  APPARATUS_CATALOG,
  listApparatus,
  listExperiments,
  loadApparatus: async (id) => loadApparatusSync(id),
  mountApparatusById: async (id, container, opts) => mountApparatusById(id, container, opts),
  loadExperiment: async (id) => loadExperimentSync(id),
  mountById: async (id, container, opts) => mountById(id, container, opts),
  Viewport3D,
  mountExperiment,
  mountApparatus,
  ensureWorkspaceStyles,
  React,
  createRoot,
};

if (typeof window !== "undefined") {
  window.__ZL_STANDALONE_LAB__ = api;
}
export default api;
`;

  // 3. 使用 esbuild 插件将 __resolvePublicAsset 重定向到内联资产，解决 file:// 下 Worker 与动态 import()
  const runtimeFileAbs = path.resolve(COMP_DIR, "_shared/runtime.js");
  const bioHeartSceneAbs = path.resolve(COMP_DIR, "experiments/biology/bio-heart/scene.js");
  const apparatusIndexAbs = path.resolve(COMP_DIR, "apparatus/index.js");
  const rootIndexAbs = path.resolve(COMP_DIR, "index.js");

  const res = await esbuild.build({
    stdin: {
      contents: virtualEntry,
      resolveDir: COMP_DIR,
      loader: "js",
      sourcefile: "standalone-entry.js",
    },
    bundle: true,
    minify: true,
    write: false,
    format: "iife",
    platform: "browser",
    target: ["es2020"],
    define: {
      "import.meta.url": "globalThis.__ZL_BASE_URL__",
    },
    plugins: [
      {
        name: "inline-file-protocol-assets",
        setup(build) {
          build.onLoad({ filter: /runtime\.js$/ }, async (args) => {
            if (path.resolve(args.path) !== runtimeFileAbs) return null;
            let src = await fs.promises.readFile(args.path, "utf8");
            src = src.replace(
              /export function __resolvePublicAsset\(relPath\)\s*\{[\s\S]*?\n\}/,
              `export function __resolvePublicAsset(relPath) {
  const clean = String(relPath || "").replace(/^\\/+/, "");
  const assets = typeof window !== "undefined" && window.__ZL_INLINE_ASSETS__;
  if (assets && assets[clean]) {
    const entry = assets[clean];
    if (entry.blobWorker) {
      if (!entry._url) entry._url = URL.createObjectURL(new Blob([entry.code], { type: "application/javascript" }));
      return entry._url;
    }
    return entry.dataUrl;
  }
  return new URL("./assets/" + clean, import.meta.url).href;
}`
            );
            return { contents: src, loader: "js" };
          });

          // file:// 下浏览器禁止创建跨域/null源 Worker：内联执行 heart-volume 计算，确保心脏模型在双击直开下正常渲染
          build.onLoad({ filter: /bio-heart[\\/]scene\.js$/ }, async (args) => {
            if (path.resolve(args.path) !== bioHeartSceneAbs) return null;
            let src = await fs.promises.readFile(args.path, "utf8");
            src = src.replace(
              /function cy\(\)\s*\{[\s\S]*?\n\}/,
              `function cy() {
  return D1 ??= new Promise((resolve, reject) => {
    const runInline = () => {
      try {
        const inlineEntry = typeof window !== "undefined" && window.__ZL_INLINE_ASSETS__ && window.__ZL_INLINE_ASSETS__[${JSON.stringify(workerRel)}];
        if (!inlineEntry) return reject(new Error("Missing inline heart worker code"));
        const mockSelf = {
          postMessage(msg) {
            if (msg && msg.data) resolve(msg.data);
            else { D1 = void 0; reject(new Error(msg?.error ?? "Heart geometry failed")); }
          }
        };
        const fn = new Function("self", inlineEntry.code);
        fn(mockSelf);
      } catch (err) {
        D1 = void 0;
        reject(err);
      }
    };
    if (typeof location !== "undefined" && location.protocol === "file:") {
      setTimeout(runInline, 0);
      return;
    }
    try {
      const w = new Worker(__resolvePublicAsset("/assets/heart-volume.worker-DbPF_SIE.js"), { type: "module" });
      w.onmessage = (o) => {
        w.terminate();
        o.data.data ? resolve(o.data.data) : (D1 = void 0, reject(new Error(o.data.error ?? "Heart geometry worker failed")));
      };
      w.onerror = () => {
        w.terminate();
        runInline();
      };
    } catch {
      runInline();
    }
  });
}`
            );
            return { contents: src, loader: "js" };
          });

          // 剔除 apparatus/index.js 与 index.js 里未用的动态 import() loader 表，避免留下带相对路径的 import() 字符
          build.onLoad({ filter: /index\.js$/ }, async (args) => {
            const p = path.resolve(args.path);
            if (p === apparatusIndexAbs || p === rootIndexAbs) {
              let src = await fs.promises.readFile(args.path, "utf8");
              src = src.replace(/\(\)\s*=>\s*import\([^)]+\)/g, "() => Promise.resolve(null)");
              return { contents: src, loader: "js" };
            }
            return null;
          });
        },
      },
    ],
  });

  if (res.errors.length) {
    throw new Error("Standalone build failed: " + JSON.stringify(res.errors));
  }

  // 安全转义 </script> 防止破坏 HTML
  const bundleJs = res.outputFiles[0].text.replace(/<\/script/gi, "<\\/script");
  const assetsJson = JSON.stringify(inlineAssets).replace(/<\/script/gi, "<\\/script");

  const html = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>3D 实验与独立器材离线总览（单文件直开版）</title>
<style id="zl-components-workspace-css">${cssText}</style>
<style>
  :root {
    --bg: #0d1218;
    --panel: #141b23;
    --panel-2: #1b242e;
    --line: #263241;
    --text: #e6edf5;
    --muted: #8ea0b4;
    --accent: #4fb3d9;
    --accent-2: #e0b25c;
    --danger: #e2685c;
  }
  * { box-sizing: border-box; }
  html, body { height: 100%; }
  body {
    margin: 0;
    font: 14px/1.55 "Microsoft YaHei", "PingFang SC", system-ui, sans-serif;
    color: var(--text);
    background: radial-gradient(1200px 600px at 15% -10%, #1b2a38 0%, var(--bg) 60%);
    overflow: hidden;
  }
  .app { display: grid; grid-template-columns: 280px 1fr; height: 100vh; }
  aside {
    border-right: 1px solid var(--line);
    background: linear-gradient(180deg, rgba(20,27,35,.96), rgba(13,18,24,.96));
    display: flex; flex-direction: column; min-height: 0;
  }
  .brand { padding: 16px 16px 12px; border-bottom: 1px solid var(--line); }
  .brand h1 { margin: 0 0 4px; font-size: 16px; letter-spacing: .04em; }
  .brand p { margin: 0; color: var(--muted); font-size: 12px; }
  .mode-tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; padding: 10px 14px 4px; }
  .mode-tabs button {
    padding: 7px 6px; border-radius: 8px; border: 1px solid var(--line);
    background: #10171f; color: var(--muted); cursor: pointer; font-size: 12px; font-weight: 600;
  }
  .mode-tabs button.active {
    background: rgba(79,179,217,.16); border-color: rgba(79,179,217,.5); color: #bfe8f7;
  }
  .search { padding: 8px 14px 10px; }
  .search input {
    width: 100%; padding: 8px 10px; border-radius: 8px;
    border: 1px solid var(--line); background: #0f151c; color: var(--text); outline: none;
  }
  .search input:focus { border-color: var(--accent); }
  .cats { list-style: none; margin: 0; padding: 0 8px 12px; overflow: auto; flex: 1; }
  .cats li {
    display: flex; justify-content: space-between; gap: 8px;
    padding: 8px 10px; border-radius: 8px; cursor: pointer; color: var(--muted); font-size: 13px;
  }
  .cats li:hover { background: var(--panel-2); color: var(--text); }
  .cats li.active { background: rgba(79,179,217,.14); color: var(--accent); }
  .cats li span.n { font-variant-numeric: tabular-nums; opacity: .8; }
  .foot { padding: 10px 14px 14px; border-top: 1px solid var(--line); color: var(--muted); font-size: 11px; line-height: 1.5; }

  main { display: flex; flex-direction: column; min-width: 0; min-height: 0; }
  header.bar {
    display: flex; align-items: center; gap: 16px;
    padding: 14px 20px; border-bottom: 1px solid var(--line); background: rgba(13,18,24,.6);
  }
  header.bar h2 { margin: 0; font-size: 15px; font-weight: 600; }
  header.bar .count { color: var(--muted); font-size: 12px; }
  header.bar .hint { margin-left: auto; color: var(--muted); font-size: 12px; }

  .grid {
    padding: 16px 20px 60px; overflow: auto;
    display: grid; gap: 10px;
    grid-template-columns: repeat(auto-fill, minmax(215px, 1fr));
  }
  .card {
    border: 1px solid var(--line); background: linear-gradient(180deg, var(--panel), #11181f);
    border-radius: 10px; padding: 12px 12px 10px; cursor: pointer; position: relative;
    transition: transform .12s ease, border-color .12s ease, background .12s ease;
  }
  .card:hover { transform: translateY(-2px); border-color: #36536b; background: linear-gradient(180deg, #182430, #121a22); }
  .card .zh { font-weight: 600; margin-bottom: 2px; }
  .card .id { color: var(--muted); font-size: 11px; font-family: Consolas, monospace; }
  .card .desc {
    color: #a9bacd; font-size: 11.5px; margin-top: 8px;
    display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
    min-height: 34px;
  }
  .card .tags { margin-top: 8px; display: flex; gap: 6px; flex-wrap: wrap; }
  .tag { font-size: 10px; padding: 1px 6px; border-radius: 999px; border: 1px solid var(--line); color: var(--muted); }
  .tag.hand { color: var(--accent-2); border-color: rgba(224,178,92,.4); }
  .tag.used { color: var(--accent); border-color: rgba(79,179,217,.35); }

  .drawer {
    position: fixed; top: 0; right: 0; width: min(60vw, 840px); height: 100vh;
    background: #0c1116; border-left: 1px solid var(--line);
    transform: translateX(102%); transition: transform .22s ease; display: flex; flex-direction: column;
    z-index: 20; box-shadow: -24px 0 60px rgba(0,0,0,.45);
  }
  .drawer.open { transform: translateX(0); }
  .drawer .dhead { display: flex; align-items: center; gap: 10px; padding: 14px 16px; border-bottom: 1px solid var(--line); }
  .drawer .dhead .t { font-weight: 600; }
  .drawer .dhead .s { color: var(--muted); font-size: 11px; font-family: Consolas, monospace; }
  .drawer .dhead button { margin-left: auto; }
  .stage { flex: 1; min-height: 0; position: relative; background: #0b1117; overflow: hidden; }
  .stage .empty { position: absolute; inset: 0; display: grid; place-items: center; color: var(--muted); font-size: 12px; }
  .props { border-top: 1px solid var(--line); padding: 10px 16px 14px; max-height: 36vh; overflow: auto; background: var(--panel); }
  .props h4 { margin: 0 0 8px; font-size: 12px; color: var(--muted); font-weight: 600; letter-spacing: .04em; }
  .prow { display: grid; grid-template-columns: 140px 1fr; gap: 10px; align-items: center; padding: 4px 0; }
  .prow label { color: #b9c8d8; font-size: 12px; font-family: Consolas, monospace; }
  .prow .ctl { display: flex; gap: 6px; align-items: center; }
  .prow input[type="number"], .prow input[type="text"], .prow select {
    width: 100%; padding: 5px 8px; border-radius: 6px; border: 1px solid var(--line);
    background: #0f151c; color: var(--text); outline: none; font-family: Consolas, monospace; font-size: 12px;
  }
  .prow input:focus, .prow select:focus { border-color: var(--accent); }
  .prow .desc { grid-column: 2; color: #7f93a8; font-size: 11px; margin-top: -2px; }
  .prow input[type="checkbox"] { width: 16px; height: 16px; accent-color: var(--accent); }
  .eval-box {
    margin-bottom: 10px; padding: 8px 10px; border-radius: 8px;
    border: 1px solid #26394a; background: #101b25; font-size: 12px; color: #bfe8f7;
  }
  .presets { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 8px; }
  .tools { display: flex; gap: 8px; padding: 10px 16px; border-top: 1px solid var(--line); background: #101820; flex-wrap: wrap; }
  button {
    padding: 6px 11px; border-radius: 7px; border: 1px solid var(--line);
    background: #17212b; color: var(--text); cursor: pointer; font-size: 12px;
  }
  button:hover { border-color: #3a556c; }
  button.primary { background: rgba(79,179,217,.16); border-color: rgba(79,179,217,.45); color: #bfe8f7; }
  .code { font-family: Consolas, monospace; font-size: 11px; color: #9fd0e4; padding: 8px 16px 12px; border-top: 1px solid var(--line); background: #0c1116; white-space: pre-wrap; }
  .toast {
    position: fixed; left: 50%; bottom: 26px; transform: translateX(-50%);
    background: #1c2a36; border: 1px solid #37536a; color: #d9ecf7;
    padding: 8px 14px; border-radius: 8px; font-size: 12px; opacity: 0; pointer-events: none;
    transition: opacity .2s ease; z-index: 50;
  }
  .toast.show { opacity: 1; }
</style>
</head>
<body>
<div class="app">
  <aside>
    <div class="brand">
      <h1>3D 实验与器材总览</h1>
      <p id="subtitle">单文件离线条目加载中…</p>
    </div>
    <div class="mode-tabs">
      <button id="tabApparatus" class="active">独立器材</button>
      <button id="tabExperiments">完整实验</button>
    </div>
    <div class="search"><input id="q" type="search" placeholder="搜索中文名 / id / 主题" autocomplete="off" /></div>
    <ul class="cats" id="cats"></ul>
    <div class="foot">单 HTML 离线直开版：双击即可运行，无需启动服务器；点击卡片实时渲染 3D 并调节参数。</div>
  </aside>

  <main>
    <header class="bar">
      <h2 id="title">全部器材</h2>
      <span class="count" id="count"></span>
      <span class="hint">Esc 关闭 · 拖动旋转 · 滚轮缩放</span>
    </header>
    <div class="grid" id="grid"></div>
  </main>
</div>

<div class="drawer" id="drawer">
  <div class="dhead">
    <div>
      <div class="t" id="dTitle">—</div>
      <div class="s" id="dSub">—</div>
    </div>
    <button id="close">关闭</button>
  </div>
  <div class="stage" id="stage"><div class="empty">正在挂载…</div></div>
  <div class="tools">
    <button id="resetProps">重置参数</button>
    <button id="resetCam">重置机位</button>
    <button id="toggleBench">切换实验台</button>
    <button id="toggleRun" style="display:none">开始 / 暂停演示</button>
    <button class="primary" id="copy">复制 import</button>
  </div>
  <div class="props"><h4>参数与交互</h4><div id="props"></div></div>
  <div class="code" id="code"></div>
</div>

<div class="toast" id="toast"></div>

<script>window.__ZL_BASE_URL__ = location.href; window.__ZL_INLINE_ASSETS__ = ${assetsJson};</script>
<script>${bundleJs}</script>
<script>
(function () {
  const lib = window.__ZL_STANDALONE_LAB__;
  const $ = (id) => document.getElementById(id);
  const APP_CATS = ["electricity", "mechanics", "optics", "chemistry", "biology", "geography", "common"];
  const EXP_CATS = ["physics", "chemistry", "biology", "geography"];
  const SUBJ_ZH = { physics: "物理", chemistry: "化学", biology: "生物", geography: "地理" };

  const state = {
    mode: "apparatus", // "apparatus" | "experiments"
    allApps: lib.listApparatus(),
    allExps: lib.catalog.experiments,
    category: "",
    keyword: "",
    current: null,
    ctrl: null,
    bench: true,
    running: false,
  };

  $("tabApparatus").textContent = "独立器材 (" + state.allApps.length + ")";
  $("tabExperiments").textContent = "完整实验 (" + state.allExps.length + ")";
  $("subtitle").textContent = state.allApps.length + " 器材 + " + state.allExps.length + " 实验（双击直开）";

  function toast(msg) {
    const el = $("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove("show"), 1600);
  }

  function renderCats() {
    const list = state.mode === "apparatus" ? state.allApps : state.allExps;
    const keyField = state.mode === "apparatus" ? "category" : "subject";
    const order = state.mode === "apparatus" ? APP_CATS : EXP_CATS;
    const counts = new Map();
    for (const item of list) counts.set(item[keyField], (counts.get(item[keyField]) || 0) + 1);
    const cats = order.filter((c) => counts.has(c));
    const labelOf = (c) => {
      if (state.mode === "experiments") return SUBJ_ZH[c] || c;
      const hit = list.find((i) => i.category === c);
      return (hit && hit.categoryZh) || c;
    };
    const rows = [["", state.mode === "apparatus" ? "全部器材" : "全部实验", list.length]].concat(
      cats.map((c) => [c, labelOf(c), counts.get(c)])
    );
    $("cats").innerHTML = rows
      .map(([k, label, n]) =>
        '<li data-cat="' + k + '" class="' + (state.category === k ? "active" : "") + '">' +
        "<span>" + label + '</span><span class="n">' + n + "</span></li>"
      )
      .join("");
    for (const li of $("cats").children) {
      li.onclick = () => {
        state.category = li.dataset.cat;
        renderCats();
        renderGrid();
      };
    }
  }

  function filtered() {
    const list = state.mode === "apparatus" ? state.allApps : state.allExps;
    const keyField = state.mode === "apparatus" ? "category" : "subject";
    const kw = state.keyword.trim().toLowerCase();
    return list.filter((item) => {
      if (state.category && item[keyField] !== state.category) return false;
      if (!kw) return true;
      const hay = state.mode === "apparatus"
        ? [item.zhName, item.id, item.exportName, item.description]
        : [item.title, item.sceneId, item.topic, item.subjectZh, item.stageZh];
      return hay.join(" ").toLowerCase().includes(kw);
    });
  }

  function renderGrid() {
    const items = filtered();
    const list = state.mode === "apparatus" ? state.allApps : state.allExps;
    if (state.mode === "apparatus") {
      $("title").textContent = state.category ? ((items[0] && items[0].categoryZh) || state.category) : "全部器材";
      $("count").textContent = items.length + " / " + list.length;
      $("grid").innerHTML = items
        .map((item) => {
          const hand = item.author === "handwritten";
          return (
            '<div class="card" data-id="' + item.id + '">' +
            '<div class="zh">' + item.zhName + "</div>" +
            '<div class="id">' + item.id + " · " + item.exportName + "</div>" +
            '<div class="desc">' + (item.description || "") + "</div>" +
            '<div class="tags"><span class="tag">' + (item.categoryZh || item.category) + "</span>" +
            '<span class="tag ' + (hand ? "hand" : "") + '">' + (hand ? "手写 Three.js" : "场景抽离") + "</span>" +
            (item.usedInCount ? '<span class="tag used">' + item.usedInCount + " 项实验在用</span>" : "") +
            "</div></div>"
          );
        })
        .join("");
    } else {
      $("title").textContent = state.category ? (SUBJ_ZH[state.category] || state.category) : "全部实验";
      $("count").textContent = items.length + " / " + list.length;
      $("grid").innerHTML = items
        .map((item) => (
          '<div class="card" data-id="' + item.sceneId + '">' +
          '<div class="zh">' + item.title + "</div>" +
          '<div class="id">' + item.sceneId + "</div>" +
          '<div class="desc">' + (item.topic || item.subjectZh + "实验") + "</div>" +
          '<div class="tags"><span class="tag">' + item.subjectZh + " · " + item.stageZh + "</span>" +
          (item.sharedApparatus && item.sharedApparatus.length
            ? '<span class="tag used">' + item.sharedApparatus.length + " 件器材</span>" : "") +
          "</div></div>"
        ))
        .join("");
    }
    for (const card of $("grid").children) {
      card.onclick = () => openItem(card.dataset.id);
    }
  }

  function clearStage() {
    if (state.ctrl) {
      try { state.ctrl.unmount(); } catch {}
      state.ctrl = null;
    }
    $("stage").innerHTML = '<div class="empty">正在挂载…</div>';
  }

  function updateEvalBox() {
    const box = $("evalBox");
    if (!box || !state.ctrl || !state.ctrl.evaluate) return;
    try {
      const r = state.ctrl.evaluate();
      if (r) box.textContent = (r.title ? r.title + "：" : "") + r.value;
    } catch {}
  }

  async function openItem(id) {
    state.running = false;
    $("drawer").classList.add("open");
    if (state.mode === "apparatus") {
      const item = state.allApps.find((i) => i.id === id);
      if (!item) return;
      state.current = item;
      $("dTitle").textContent = item.zhName;
      $("dSub").textContent = item.id + " · " + item.exportName + " · " + (item.categoryZh || item.category);
      $("toggleBench").style.display = "";
      $("toggleRun").style.display = "none";
      $("code").textContent =
        'import { mount } from "./components/apparatus/' + item.id + '/index.js";\\n' +
        'const ctrl = mount("#stage", { props: ' + JSON.stringify(item.defaults || {}) + " });";
      renderApparatusProps(item);
      clearStage();
      await new Promise((r) => requestAnimationFrame(r));
      await new Promise((r) => setTimeout(r, 80));
      try {
        const ctrl = await lib.mountApparatusById(id, $("stage"), { showBench: state.bench });
        state.ctrl = ctrl;
        const empty = $("stage").querySelector(".empty");
        if (empty) empty.remove();
      } catch (err) {
        $("stage").innerHTML = '<div class="empty" style="color:#e2685c">挂载失败：' + (err && err.message) + "</div>";
      }
    } else {
      const mod = await lib.loadExperiment(id);
      const exp = mod.experiment;
      const meta = mod.manifest;
      state.current = meta;
      $("dTitle").textContent = meta.title;
      $("dSub").textContent = meta.sceneId + " · " + meta.subjectZh + " · " + meta.stageZh;
      $("toggleBench").style.display = "none";
      // 以实际实验模块的 simulation 契约为准；manifest.hasSimulation 是旧抽取字段，
      // 部分实验（如伽利略斜面）虽有完整时间仿真，却会被旧字段误标为 false。
      const hasSimulation = Boolean(exp && exp.simulation);
      $("toggleRun").style.display = hasSimulation ? "" : "none";
      $("toggleRun").textContent = hasSimulation ? "开始演示" : "";
      $("code").textContent =
        'import { mount } from "./components/experiments/' + meta.subject + "/" + meta.sceneId + '/index.js";\\n' +
        'const ctrl = mount("#stage");';
      renderExperimentProps(exp);
      clearStage();
      await new Promise((r) => requestAnimationFrame(r));
      await new Promise((r) => setTimeout(r, 80));
      try {
        const ctrl = await lib.mountById(id, $("stage"), { onChange: updateEvalBox });
        state.ctrl = ctrl;
        const empty = $("stage").querySelector(".empty");
        if (empty) empty.remove();
        updateEvalBox();
      } catch (err) {
        $("stage").innerHTML = '<div class="empty" style="color:#e2685c">挂载失败：' + (err && err.message) + "</div>";
      }
    }
  }

  function renderApparatusProps(item) {
    const schema = item.propsSchema || [];
    if (!schema.length) {
      $("props").innerHTML = '<div class="desc">该器材只有标准空间变换属性（at / rotation / scale）。</div>';
      return;
    }
    $("props").innerHTML = schema
      .map((p, i) => {
        const pid = "p" + i;
        let input;
        if (p.type === "boolean") {
          input = '<input id="' + pid + '" type="checkbox" ' + (p.default ? "checked" : "") + " />";
        } else if (p.type === "vec3" && Array.isArray(p.default)) {
          input = p.default
            .map((v, k) => '<input data-vec="' + pid + '" data-k="' + k + '" type="number" step="0.01" value="' + v + '" />')
            .join("");
        } else if (p.type === "number") {
          input = '<input id="' + pid + '" type="number" step="0.01" value="' + p.default + '" />';
        } else if (p.type === "any" || p.type === "vec3[]" || p.type === "function") {
          input = '<input id="' + pid + '" type="text" value="' + String(JSON.stringify(p.default)).replace(/"/g, "&quot;") + '" disabled />';
        } else {
          input = '<input id="' + pid + '" type="text" value="' + String(p.default).replace(/"/g, "&quot;") + '" />';
        }
        return (
          '<div class="prow"><label for="' + pid + '">' + p.key + "</label>" +
          '<div class="ctl">' + input + "</div>" +
          '<div class="desc">' + (p.desc || "") + (p.type ? " (" + p.type + ")" : "") + "</div></div>"
        );
      })
      .join("");

    schema.forEach((p, i) => {
      const el = $("p" + i);
      if (!el || el.disabled) return;
      const apply = () => {
        if (!state.ctrl) return;
        let value;
        if (p.type === "boolean") value = el.checked;
        else if (p.type === "number") value = Number(el.value);
        else value = el.value;
        try { state.ctrl.setProps({ [p.key]: value }); } catch (err) { toast("参数无效：" + err.message); }
      };
      el.addEventListener("change", apply);
      el.addEventListener("input", apply);
    });

    for (const vec of $("props").querySelectorAll("[data-vec]")) {
      vec.addEventListener("change", () => {
        const key = schema[Number(vec.dataset.vec.slice(1))].key;
        const arr = Array.from($("props").querySelectorAll('[data-vec="' + vec.dataset.vec + '"]')).map((n) => Number(n.value));
        state.ctrl?.setProps({ [key]: arr });
      });
    }
  }

  function renderExperimentProps(exp) {
    const fields = exp.fields || [];
    const presets = exp.presets || [];
    let html = '<div class="eval-box" id="evalBox">计算结果加载中…</div>';
    if (presets.length) {
      html += '<div class="presets">' + presets.map((pr, idx) =>
        '<button type="button" data-preset="' + idx + '">' + pr.label + "</button>"
      ).join("") + "</div>";
    }
    if (fields.length) {
      html += fields.map((f, i) => {
        const eid = "ef" + i;
        const val = exp.defaults ? exp.defaults[f.key] : "";
        let ctl;
        if (Array.isArray(f.options) && f.options.length) {
          ctl = '<select id="' + eid + '">' + f.options.map((o) =>
            '<option value="' + o.value + '"' + (String(o.value) === String(val) ? " selected" : "") + ">" + o.label + "</option>"
          ).join("") + "</select>";
        } else {
          ctl = '<input id="' + eid + '" type="number" min="' + f.min + '" max="' + f.max + '" step="' + (f.step || 1) + '" value="' + val + '" />';
        }
        return '<div class="prow"><label for="' + eid + '">' + f.label + '</label><div class="ctl">' + ctl + "</div></div>";
      }).join("");
    }
    $("props").innerHTML = html;

    for (const btn of $("props").querySelectorAll("[data-preset]")) {
      btn.onclick = () => {
        const pr = presets[Number(btn.dataset.preset)];
        if (pr && pr.values && state.ctrl) {
          state.ctrl.setParams(pr.values);
          updateEvalBox();
        }
      };
    }
    fields.forEach((f, i) => {
      const el = $("ef" + i);
      if (!el) return;
      const apply = () => {
        if (!state.ctrl) return;
        const raw = el.value;
        const num = Number(raw);
        state.ctrl.setParams({ [f.key]: Number.isNaN(num) ? raw : num });
        updateEvalBox();
      };
      el.addEventListener("change", apply);
      el.addEventListener("input", apply);
    });
  }

  $("tabApparatus").onclick = () => {
    state.mode = "apparatus";
    state.category = "";
    $("tabApparatus").classList.add("active");
    $("tabExperiments").classList.remove("active");
    renderCats();
    renderGrid();
  };
  $("tabExperiments").onclick = () => {
    state.mode = "experiments";
    state.category = "";
    $("tabExperiments").classList.add("active");
    $("tabApparatus").classList.remove("active");
    renderCats();
    renderGrid();
  };
  $("q").addEventListener("input", (e) => {
    state.keyword = e.target.value;
    renderGrid();
  });
  $("close").onclick = () => $("drawer").classList.remove("open");
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") $("drawer").classList.remove("open");
  });
  $("resetProps").onclick = () => {
    state.ctrl?.reset();
    if (state.mode === "apparatus" && state.current) renderApparatusProps(state.current);
    updateEvalBox();
  };
  $("resetCam").onclick = () => state.ctrl?.resetCamera();
  $("toggleBench").onclick = () => {
    state.bench = !state.bench;
    state.ctrl?.setBench?.(state.bench);
    toast(state.bench ? "已显示实验台" : "已隐藏实验台");
  };
  $("toggleRun").onclick = () => {
    state.running = !state.running;
    state.ctrl?.setRunning?.(state.running);
  };
  $("copy").onclick = async () => {
    try {
      await navigator.clipboard.writeText($("code").textContent);
      toast("已复制 import 片段");
    } catch {
      toast("复制失败，请手动选择文本");
    }
  };

  renderCats();
  renderGrid();
})();
</script>
</body>
</html>
`;

  fs.writeFileSync(OUT_HTML, html, "utf8");
  const sizeMB = (Buffer.byteLength(html, "utf8") / 1024 / 1024).toFixed(2);
  console.log(`Generated ${OUT_HTML} (${sizeMB} MB, ${appCatalog.total} apparatus + ${catalog.totalExperiments} experiments)`);
}

if (import.meta.url === "file:///" + path.resolve(process.argv[1]).replace(/\\/g, "/") || process.argv[1]?.endsWith("build_standalone_html.mjs")) {
  buildStandaloneHtml().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
