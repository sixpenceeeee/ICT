/**
 * verify_components.mjs — 全量验证 3D/components/ 模块化组件库
 *
 * 验证四层契约：
 *   1. 静态目录完整性：143 个实验目录（各 5 文件）+ 全部独立仪器与模型目录（各 4 文件），manifest/README 100% 齐全；
 *   2. 全量 ES Module 编译与依赖闭合检查（143 实验 + 全部独立器材 + 2 根入口真实 esbuild 打包，0 报错 0 警告）；
 *   3. 纯浏览器端动态模块执行 & 模型契约校验（在真实 Chromium 内依次验证全部 143 项实验与全部独立器材/模型目录）；
 *   4. 真 WebGL 3D 渲染冒烟验收（9 项典型实验 + 代表性单器材 `mount()` 独立挂载与参数更新 + 多器材自由组合渲染，0 页面报错、0 控制台报错、0 404）；
 *   5. 器材总览页 `gallery.html` 冒烟：卡片数量与目录一致、点击首卡能把 3D 画布挂起来。
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire("file:///D:/codeplus/ICT/package.json");
const eduRequire = createRequire("file:///D:/codeplus/ICT/code/eduforge/node_modules/.pnpm/node_modules/pkg.json");
const esbuild = eduRequire("esbuild");
const { chromium } = require("playwright-core");

const ROOT = path.resolve("D:/codeplus/ICT/3D");
const COMP_DIR = path.join(ROOT, "components");
const CHROME_PATH = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".woff2": "font/woff2",
};

function startStaticServer(rootDir = ROOT) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
      if (urlPath === "/favicon.ico") {
        res.writeHead(204);
        res.end();
        return;
      }
      if (urlPath === "/__test_harness.html") {
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        res.end(`<!doctype html>
<html>
<head><meta charset="utf-8"><style>html,body,#stage{width:100%;height:100%;margin:0;background:#0b1117;overflow:hidden;}</style></head>
<body><div id="stage"></div></body>
</html>`);
        return;
      }
      const fp = path.normalize(path.join(rootDir, urlPath));
      if (!fp.startsWith(rootDir) || !fs.existsSync(fp) || fs.statSync(fp).isDirectory()) {
        res.writeHead(404);
        res.end("Not found: " + urlPath);
        return;
      }
      const ext = path.extname(fp).toLowerCase();
      res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
      fs.createReadStream(fp).pipe(res);
    });
    server.listen(0, "127.0.0.1", () => {
      const addr = server.address();
      resolve({ server, baseUrl: `http://127.0.0.1:${addr.port}` });
    });
  });
}

async function runEsbuildChecks(catalog, appCatalog) {
  const entries = [
    path.join(COMP_DIR, "index.js"),
    path.join(COMP_DIR, "apparatus/index.js"),
    ...appCatalog.apparatus.map((a) => path.join(COMP_DIR, "apparatus", a.id, "index.js")),
    ...catalog.experiments.map((e) => path.join(COMP_DIR, "experiments", e.subject, e.sceneId, "index.js")),
  ];

  let checked = 0;
  for (const entry of entries) {
    const res = await esbuild.build({
      entryPoints: [entry],
      bundle: true,
      write: false,
      format: "esm",
      platform: "browser",
      logLevel: "silent",
      external: [],
    });
    assert.equal(res.errors.length, 0, `esbuild errors in ${entry}: ${JSON.stringify(res.errors)}`);
    assert.equal(res.warnings.length, 0, `esbuild warnings in ${entry}: ${JSON.stringify(res.warnings)}`);
    assert.ok(res.outputFiles[0].contents.length > 500, `Empty bundle for ${entry}`);
    checked++;
  }
  console.log(`[PASS Layer 2] esbuild compiled & verified all ${checked} ES module entrypoints cleanly (143 experiments + ${appCatalog.total} apparatus + 2 roots, 0 errors, 0 warnings).`);}

async function runBrowserChecks(catalog, appCatalog) {
  const { server, baseUrl } = await startStaticServer();
  const browser = await chromium.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ["--use-gl=angle", "--use-angle=swiftshader"],
  });

  const failedReqs = [];
  const pageErrors = [];
  const consoleErrors = [];
  const externalReqs = [];

  try {
    const ctx = await browser.newContext({ viewport: { width: 1024, height: 700 } });
    const page = await ctx.newPage();
    page.on("pageerror", (e) => pageErrors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") consoleErrors.push(m.text());
    });
    page.on("response", (r) => {
      if (r.status() >= 400 && !r.url().includes("favicon")) {
        failedReqs.push(`${r.status()} ${r.url()}`);
      }
    });
    page.on("request", (r) => {
      const u = new URL(r.url());
      if (u.hostname !== "127.0.0.1" && u.hostname !== "localhost") {
        externalReqs.push(r.url());
      }
    });

    await page.goto(`${baseUrl}/__test_harness.html`, { waitUntil: "load" });

    // Layer 3: Import & evaluate ALL 143 experiment modules + ALL per-folder apparatus modules in Chrome ESM!
    let evalSummary;
    try {
      evalSummary = await page.evaluate(async ({ exps, apps }) => {
        const rootMod = await import("/components/index.js");
        const list = rootMod.listExperiments();
        if (list.length !== 143) throw new Error("Expected 143 in listExperiments, got " + list.length);

        let okCount = 0;
        const bad = [];
        for (const item of exps) {
          try {
            const mod = await rootMod.loadExperiment(item.sceneId);
            const exp = mod.experiment;
            if (!exp || typeof exp.Scene !== "function") {
              throw new Error("Missing Scene function");
            }
            const res = exp.simulation?.result ? exp.simulation.result(exp.defaults, 10) : exp.result(exp.defaults, 10);
            const rec = exp.simulation?.record ? exp.simulation.record(exp.defaults, 10) : exp.record(exp.defaults, 10);
            if (!res || !res.title || res.value === undefined) throw new Error("Invalid result()");
            if (!Array.isArray(rec) || rec.length !== exp.headers.length) {
              throw new Error(`Record length mismatch (${rec?.length} vs ${exp.headers?.length})`);
            }
            okCount++;
          } catch (err) {
            bad.push(`${item.sceneId}: ${err.message}`);
          }
        }

        const listedApps = rootMod.listApparatus();
        if (listedApps.length !== apps.length) {
          throw new Error(`Expected ${apps.length} in listApparatus, got ${listedApps.length}`);
        }
        let appOk = 0;
        const appBad = [];
        for (const a of apps) {
          try {
            const mod = await rootMod.loadApparatus(a.id);
            if (typeof mod.mount !== "function") throw new Error("Missing mount()");
            if (typeof mod.Component !== "function") throw new Error("Missing Component");
            if (typeof mod[a.exportName] !== "function") throw new Error("Missing named export " + a.exportName);
            if (!mod.manifest || mod.manifest.id !== a.id) throw new Error("Invalid manifest");
            appOk++;
          } catch (err) {
            appBad.push(`${a.id}: ${err.message}`);
          }
        }

        return { okCount, bad, appOk, appBad, apparatusCount: Object.keys(rootMod.apparatus.default).length };
      }, { exps: catalog.experiments, apps: appCatalog.apparatus });
    } catch (err) {
      console.error("Browser diagnostics:", { pageErrors, consoleErrors, failedReqs });
      throw err;
    }

    assert.equal(evalSummary.bad.length, 0, `Model evaluation failures: ${evalSummary.bad.join("; ")}`);
    assert.equal(evalSummary.okCount, 143, `Expected 143 modules evaluated, got ${evalSummary.okCount}`);
    assert.equal(evalSummary.appBad.length, 0, `Apparatus load failures: ${evalSummary.appBad.join("; ")}`);
    assert.equal(evalSummary.appOk, appCatalog.total, `Expected ${appCatalog.total} apparatus evaluated, got ${evalSummary.appOk}`);
    assert.equal(evalSummary.apparatusCount, appCatalog.total, `Expected ${appCatalog.total} apparatus default exports, got ${evalSummary.apparatusCount}`);
    console.log(`[PASS Layer 3] Real Chrome ESM loaded & verified all 143/143 experiment modules and all ${evalSummary.appOk}/${appCatalog.total} standalone apparatus modules.`);

    // Layer 4: Real WebGL mounting & parameter updates across representative experiments
    const webglTargets = [
      { sceneId: "friction", patch: { mass: 1200, coefficient: 0.5 } },
      { sceneId: "ammeter", patch: { closed: 1, voltage: 3 } },
      { sceneId: "equal-force-cut", patch: { cut: 40 } },
      { sceneId: "high-phys-ticker", patch: { angle: 5, index: 8 } },
      { sceneId: "chem-metal-activity", patch: { metal: 0, salt: 1 } },
      { sceneId: "chem-hydrogen-peroxide", patch: { solution: 5, percent: 6 } },
      { sceneId: "bio-heart", patch: { spread: 50 } },
      { sceneId: "bio-plant-cell", patch: { spread: 60 } },
      { sceneId: "geo-rotation", patch: { hour: 12 } },
    ];

    for (const target of webglTargets) {
      const mountRes = await page.evaluate(async ({ sceneId, patch }) => {
        const container = document.getElementById("stage");
        const { mountById } = await import("/components/index.js");
        const ctrl = await mountById(sceneId, container);
        // Wait for [data-scene-ready="true"]
        const deadline = Date.now() + 25000;
        while (Date.now() < deadline) {
          if (container.querySelector('[data-scene-ready="true"] canvas')) break;
          await new Promise((r) => setTimeout(r, 80));
        }
        const ready = Boolean(container.querySelector('[data-scene-ready="true"] canvas'));
        const canvas = container.querySelector("canvas");
        const box = canvas?.getBoundingClientRect();
        const beforeVal = ctrl.evaluate()?.value;
        ctrl.setParams(patch);
        await new Promise((r) => setTimeout(r, 150));
        const afterVal = ctrl.evaluate()?.value;
        ctrl.unmount();
        container.innerHTML = "";
        await new Promise((r) => setTimeout(r, 120));
        return { ready, width: box?.width || 0, height: box?.height || 0, beforeVal, afterVal };
      }, target);

      if (!mountRes.ready) {
        console.error("WebGL target diagnostics:", target.sceneId, { failedReqs, pageErrors, consoleErrors });
      }
      assert.equal(mountRes.ready, true, `${target.sceneId}: WebGL canvas failed to become ready`);
      assert.ok(mountRes.width >= 400 && mountRes.height >= 300, `${target.sceneId}: invalid canvas size ${mountRes.width}x${mountRes.height}`);
      console.log(`[PASS Layer 4 WebGL] ${target.sceneId} (${Math.round(mountRes.width)}x${Math.round(mountRes.height)}, eval=${mountRes.beforeVal} -> ${mountRes.afterVal})`);
    }

    // Layer 4b: Standalone mount() across 48 representative single-apparatus folders (Physics/Chemistry/Biology/Geography) + live setProps()
    const apparatusSamples = [
      { id: "voltmeter", patch: { value: 2.6 } },
      { id: "ammeter", patch: { value: 0.48 } },
      { id: "compact-voltmeter", patch: { value: "3.10 V" } },
      { id: "compact-ammeter", patch: { value: "0.52 A" } },
      { id: "power-supply", patch: { voltage: 9 } },
      { id: "knife-switch", patch: { closed: 1 } },
      { id: "sliding-rheostat", patch: { load: 14 } },
      { id: "light-bulb", patch: { brightness: 1.2 } },
      { id: "fixed-resistor", patch: { ohms: 20 } },
      { id: "solenoid-coil", patch: { turns: 450 } },
      { id: "micrometer", patch: { diameter: 0.62 } },
      { id: "bar-magnet", patch: { polarity: 1 } },
      { id: "magnetic-compass", patch: { angle: 1.2 } },
      { id: "electric-kettle", patch: { powered: false } },
      { id: "desk-lamp", patch: { powered: false } },
      { id: "spring-dynamometer", patch: { value: 6.8 } },
      { id: "pan-balance", patch: { weights: 130, rider: 2.4 } },
      { id: "ticker-timer", patch: { points: [0.05, 0.15, 0.3, 0.5, 0.75] } },
      { id: "wheeled-cart", patch: { deck: 0.2 } },
      { id: "maxwell-flywheel", patch: { radius: 0.42 } },
      { id: "projectile-launcher", patch: { height: 1.8, ready: false } },
      { id: "u-tube-pressure-probe", patch: { orientation: 90 } },
      { id: "overflow-cup", patch: { level: 1.5 } },
      { id: "convex-lens", patch: { scale: 0.9 } },
      { id: "plane-mirror", patch: { scale: 0.9 } },
      { id: "triangular-prism", patch: { ior: 1.6 } },
      { id: "laser-source-box", patch: { color: "#88ef84" } },
      { id: "optical-screen", patch: { scale: 0.95 } },
      { id: "double-slit-screen", patch: { separation: 0.35 } },
      { id: "interference-fringe-plate", patch: { color: 0, spacing: 0.4 } },
      { id: "alcohol-lamp", patch: { on: false } },
      { id: "graduated-cylinder", patch: { inverted: true } },
      { id: "liebig-condenser", patch: { cooling: false } },
      { id: "thermometer", patch: { sensor: 0.8 } },
      { id: "electronic-balance", patch: { grams: 245.125 } },
      { id: "drainage-gas-collector", patch: { volume: 150 } },
      { id: "molecule-ball-cluster", patch: { atoms: { C: 1, O: 2 } } },
      { id: "plant-cell-model", patch: { spread: 75 } },
      { id: "animal-cell-model", patch: { spread: 70 } },
      { id: "mitosis-chromosome-stage", patch: { stage: 2 } },
      { id: "stained-leaf-specimen", patch: { stained: false } },
      { id: "lung-bell-jar-model", patch: { pull: -40 } },
      { id: "bio-flower-model", patch: { spread: 60 } },
      { id: "bio-heart-model", patch: { spread: 50 } },
      { id: "earth-globe", patch: { daylit: false } },
      { id: "graticule-globe", patch: { full: false } },
      { id: "moon-sphere", patch: { light: [-0.8, 0.2, 0.5] } },
      { id: "contour-topography-model", patch: { level: 650 } },
    ];

    for (const sample of apparatusSamples) {
      const mRes = await page.evaluate(async ({ id, patch }) => {
        const container = document.getElementById("stage");
        const { mountApparatusById } = await import("/components/index.js");
        const ctrl = await mountApparatusById(id, container);
        const deadline = Date.now() + 10000;
        while (Date.now() < deadline) {
          if (container.querySelector('[data-scene-ready="true"] canvas')) break;
          await new Promise((r) => setTimeout(r, 60));
        }
        const ready = Boolean(container.querySelector('[data-scene-ready="true"] canvas'));
        ctrl.setProps(patch);
        await new Promise((r) => setTimeout(r, 100));
        const stillReady = Boolean(container.querySelector('[data-scene-ready="true"] canvas'));
        ctrl.unmount();
        container.innerHTML = "";
        return { ready, stillReady };
      }, sample);

      assert.equal(mRes.ready, true, `Apparatus ${sample.id} failed initial WebGL render`);
      assert.equal(mRes.stillReady, true, `Apparatus ${sample.id} lost WebGL ready state after setProps`);
    }
    console.log(`[PASS Layer 4b WebGL] Independently mounted & dynamically updated all ${apparatusSamples.length} representative single-apparatus folders cleanly.`);

    // Layer 4d: 手写器材逐个真实挂载（几何参数非法会在这里暴露为页面/控制台错误）
    const handwrittenIds = appCatalog.apparatus.filter((a) => a.author === "handwritten").map((a) => a.id);
    for (const id of handwrittenIds) {
      const ready = await page.evaluate(async (appId) => {
        const container = document.getElementById("stage");
        const { mountApparatusById } = await import("/components/index.js");
        const ctrl = await mountApparatusById(appId, container);
        const deadline = Date.now() + 8000;
        while (Date.now() < deadline) {
          if (container.querySelector('[data-scene-ready="true"] canvas')) break;
          await new Promise((r) => setTimeout(r, 50));
        }
        const ok = Boolean(container.querySelector('[data-scene-ready="true"] canvas'));
        ctrl.unmount();
        container.innerHTML = "";
        return ok;
      }, id);
      assert.equal(ready, true, `Handwritten apparatus ${id} failed WebGL mount`);
    }
    console.log(`[PASS Layer 4d WebGL] Mounted all ${handwrittenIds.length} handwritten apparatus (native Three.js geometry) cleanly.`);

    // Layer 4c: Multi-apparatus custom composition (Voltmeter + Ammeter + PowerSupply + FixedResistor + KnifeSwitch)
    const appRender = await page.evaluate(async () => {
      const container = document.getElementById("stage");
      const { apparatus, Viewport3D, React, createRoot, ensureWorkspaceStyles } = await import("/components/index.js");
      ensureWorkspaceStyles();
      const { Voltmeter, Ammeter, PowerSupply, FixedResistor, KnifeSwitch, LabBench } = apparatus;
      const CustomScene = () =>
        React.createElement(
          "group",
          { position: [0, 0.75, 0] },
          React.createElement(LabBench, { width: 6.0, depth: 3.0 }),
          React.createElement(PowerSupply, { at: [-2.0, 0, -0.5], voltage: 6 }),
          React.createElement(KnifeSwitch, { at: [-0.8, 0, 0.7], closed: 1 }),
          React.createElement(FixedResistor, { at: [0.6, 0, -0.3], ohms: 10 }),
          React.createElement(Ammeter, { at: [1.9, 0, 0.4], value: 0.48, max: 0.6 }),
          React.createElement(Voltmeter, { at: [-0.2, 0, -0.6], value: 2.4, max: 3 })
        );
      const fakeModule = {
        id: "custom-apparatus-composition",
        Scene: CustomScene,
        camera: [0, 3.2, 5.8],
        target: [0, 1.2, 0],
        defaults: {},
      };
      const root = createRoot(container);
      root.render(
        React.createElement(Viewport3D, {
          module: fakeModule,
          p: {},
          time: { current: 0 },
          running: false,
          duration: 0,
          cameraKey: 0,
          guides: true,
          change: () => { },
          release: () => { },
          onTime: () => { },
          onComplete: () => { },
        })
      );
      const deadline = Date.now() + 10000;
      while (Date.now() < deadline) {
        if (container.querySelector('[data-scene-ready="true"] canvas')) break;
        await new Promise((r) => setTimeout(r, 80));
      }
      const ok = Boolean(container.querySelector('[data-scene-ready="true"] canvas'));
      root.unmount();
      return ok;
    });
    assert.equal(appRender, true, "Multi-apparatus custom composition failed WebGL render");
    console.log("[PASS Layer 4c WebGL] Multi-apparatus custom composition (Voltmeter + Ammeter + PowerSupply + FixedResistor + KnifeSwitch) rendered cleanly.");

    // Layer 5: 器材总览页 gallery.html（卡片数、点击挂载）
    await page.goto(`${baseUrl}/components/gallery.html`, { waitUntil: "load" });
    await page.waitForFunction(() => document.querySelectorAll(".card").length > 0, null, { timeout: 20000 });
    const galleryInfo = await page.evaluate(() => ({
      cards: document.querySelectorAll(".card").length,
      subtitle: document.getElementById("subtitle")?.textContent || "",
    }));
    assert.equal(galleryInfo.cards, appCatalog.total, `gallery card count ${galleryInfo.cards} != ${appCatalog.total}`);
    await page.click(".card");
    await page.waitForFunction(
      () => Boolean(document.querySelector('#stage [data-scene-ready="true"] canvas')),
      null,
      { timeout: 20000 }
    );
    console.log(`[PASS Layer 5 Gallery] gallery.html listed all ${galleryInfo.cards} apparatus cards and mounted the first one into a live WebGL canvas.`);

    // Layer 6: 自包含验收——只把 components/ 当根目录服务，页面与贴图都必须能从包内取到
    const standalone = await startStaticServer(COMP_DIR);
    try {
      await page.goto(`${standalone.baseUrl}/gallery.html`, { waitUntil: "load" });
      await page.waitForFunction(() => document.querySelectorAll(".card").length > 0, null, { timeout: 20000 });
      const standaloneCards = await page.evaluate(() => document.querySelectorAll(".card").length);
      assert.equal(standaloneCards, appCatalog.total, `standalone gallery card count ${standaloneCards} != ${appCatalog.total}`);
      for (const id of ["earth-globe", "moon-sphere", "alcohol-lamp", "voltmeter"]) {
        const ready = await page.evaluate(async (appId) => {
          const mod = await import("/index.js");
          const el = document.getElementById("stage");
          document.getElementById("drawer").classList.add("open");
          if (window.__c) { try { window.__c.unmount(); } catch {} }
          el.innerHTML = "";
          window.__c = await mod.mountApparatusById(appId, el);
          const deadline = Date.now() + 10000;
          while (Date.now() < deadline) {
            if (el.querySelector('[data-scene-ready="true"] canvas')) return true;
            await new Promise((r) => setTimeout(r, 60));
          }
          return false;
        }, id);
        assert.equal(ready, true, `standalone mount failed: ${id}`);
      }
      assert.deepEqual(externalReqs, [], `standalone package made external requests: ${externalReqs.join(", ")}`);
      console.log(`[PASS Layer 6 Standalone] components/ served as its own root: ${standaloneCards} cards, 4 mounts (incl. earth texture), 0 external requests.`);
    } finally {
      standalone.server.close();
    }

    assert.deepEqual(failedReqs, [], `HTTP >=400 requests detected: ${failedReqs.join(", ")}`);
    assert.deepEqual(pageErrors, [], `Unhandled page errors: ${pageErrors.join("; ")}`);
    assert.deepEqual(consoleErrors, [], `Console errors: ${consoleErrors.join("; ")}`);
  } finally {
    await browser.close();
    server.close();
  }
}

async function main() {
  // Layer 1: Filesystem & manifest checks
  const catalog = JSON.parse(fs.readFileSync(path.join(COMP_DIR, "catalog.json"), "utf8"));
  const appCatalog = JSON.parse(fs.readFileSync(path.join(COMP_DIR, "apparatus/catalog.json"), "utf8"));
  assert.equal(catalog.totalExperiments, 143);
  assert.equal(catalog.experiments.length, 143);
  assert.deepEqual(catalog.bySubject, { physics: 60, chemistry: 45, biology: 23, geography: 15 });
  assert.equal(appCatalog.apparatus.length, appCatalog.total, "apparatus catalog length must equal total");
  assert.ok(appCatalog.total >= 343, `expected at least 343 apparatus (162 extracted + 181 handwritten), got ${appCatalog.total}`);
  assert.equal(appCatalog.apparatus.filter((a) => a.author === "handwritten").length, 181, "handwritten apparatus count must be 181");
  assert.equal(catalog.totalApparatus, appCatalog.total);

  for (const exp of catalog.experiments) {
    const dir = path.join(COMP_DIR, "experiments", exp.subject, exp.sceneId);
    for (const f of ["index.js", "scene.js", "model.js", "manifest.json", "README.md"]) {
      assert.ok(fs.existsSync(path.join(dir, f)), `Missing ${f} in ${exp.subject}/${exp.sceneId}`);
    }
  }
  for (const app of appCatalog.apparatus) {
    const dir = path.join(COMP_DIR, "apparatus", app.id);
    for (const f of ["index.js", "component.js", "manifest.json", "README.md"]) {
      assert.ok(fs.existsSync(path.join(dir, f)), `Missing ${f} in apparatus/${app.id}`);
    }
  }
  // 自包含：包内必须自带 vendor、贴图、服务与契约文档，且源码不得回指 ../public
  const selfContainedFiles = [
    "serve.mjs",
    "start.bat",
    "start.sh",
    "USAGE.md",
    "AGENTS.md",
    "manifest.schema.json",
    "_shared/vendor/react-core-Dpr9Zc_A.js",
    "_shared/vendor/three-core-Bg346pBp.js",
    "_shared/vendor/heart-volume.worker-DbPF_SIE.js",
    "_shared/assets/geography/earth-day.jpg",
    "_shared/assets/geography/lroc-color.jpg",
    "_shared/assets/geography/lola-relief.jpg",
  ];
  for (const f of selfContainedFiles) {
    assert.ok(fs.existsSync(path.join(COMP_DIR, f)), `Missing self-contained file: ${f}`);
  }
  const leaks = [];
  (function scan(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const fp = path.join(dir, entry.name);
      if (entry.isDirectory()) scan(fp);
      else if (entry.name.endsWith(".js") || entry.name.endsWith(".html")) {
        if (fs.readFileSync(fp, "utf8").includes("../../public")) leaks.push(path.relative(COMP_DIR, fp));
      }
    }
  })(COMP_DIR);
  assert.deepEqual(leaks, [], `Files still reference ../../public: ${leaks.join(", ")}`);

  assert.ok(appCatalog.apparatus.some((a) => a.id === "voltmeter" && a.exportName === "Voltmeter"));
  assert.ok(appCatalog.apparatus.some((a) => a.id === "ammeter" && a.exportName === "Ammeter"));
  console.log(`[PASS Layer 1] All 143 experiment directories (5 files each) + all ${appCatalog.total} per-apparatus directories (4 files each) exist.`);

  await runEsbuildChecks(catalog, appCatalog);
  await runBrowserChecks(catalog, appCatalog);
  console.log(`\nALL 6 COMPONENT VERIFICATION LAYERS PASSED (143/143 EXPERIMENTS + ${appCatalog.total}/${appCatalog.total} STANDALONE APPARATUS + GALLERY).`);
}

main().catch((err) => {
  console.error("COMPONENT VERIFICATION FAILED:", err);
  process.exit(1);
});
