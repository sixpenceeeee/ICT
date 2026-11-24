import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import { createRequire } from "node:module";

const require = createRequire("file:///D:/codeplus/ICT/package.json");
const { chromium } = require("playwright-core");

const ROOT_DIR = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..");
const PORT = 4179;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const CHROME_PATH = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

async function waitForServer(url, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`${url}/api/health`);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Server did not become ready within ${timeoutMs}ms`);
}

async function runApiChecks() {
  const health = await fetch(`${BASE_URL}/api/health`).then((r) => r.json());
  assert.equal(health.ok, true);
  assert.equal(health.experiments, 143);

  const catalog = await fetch(`${BASE_URL}/api/experiments`).then((r) => r.json());
  assert.equal(catalog.experiments.length, 143);

  // Verify every preview file exists on disk
  for (const exp of catalog.experiments) {
    const prevPath = path.join(ROOT_DIR, "public", "previews", `${exp.preview}.png`);
    assert.ok(fs.existsSync(prevPath), `Missing preview image: ${prevPath}`);
  }

  // Verify auth + admin flow
  const loginRes = await fetch(`${BASE_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: "admin@zhiliao.local", password: "admin123" }),
  });
  assert.equal(loginRes.status, 200);
  const cookie = loginRes.headers.get("set-cookie")?.split(";")[0];
  assert.ok(cookie, "Expected session cookie from /api/auth/login");

  const me = await fetch(`${BASE_URL}/api/auth/me`, { headers: { Cookie: cookie } }).then((r) => r.json());
  assert.equal(me.user.email, "admin@zhiliao.local");
  assert.equal(me.user.isAdmin, true);

  const overview = await fetch(`${BASE_URL}/api/admin/overview`, { headers: { Cookie: cookie } }).then((r) => r.json());
  assert.equal(overview.experiments, 143);

  console.log("[API] All API contract & asset existence checks passed (143/143 experiments).");
  return catalog.experiments;
}

async function runBrowserChecks(experiments) {
  const browser = await chromium.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ["--use-gl=angle", "--use-angle=swiftshader"],
  });

  const failedRequests = [];
  const consoleErrors = [];
  const pageErrors = [];

  try {
    const context = await browser.newContext({ viewport: { width: 1280, height: 720 } });
    const page = await context.newPage();

    page.on("pageerror", (err) => pageErrors.push(err.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("response", (res) => {
      if (res.status() >= 400 && !res.url().includes("favicon")) {
        failedRequests.push(`${res.status()} ${res.url()}`);
      }
    });

    // 1. Landing page (/)
    await page.goto(`${BASE_URL}/`, { waitUntil: "networkidle" });
    await page.waitForSelector("canvas", { timeout: 15000 });
    const homeHeading = await page.textContent("h1");
    assert.ok(homeHeading.includes("让好奇心"), `Unexpected home h1: ${homeHeading}`);
    console.log("[UI] Home (/) rendered 3D HeroScene & heading.");

    // 2. Experiments plaza (/experiments?subject=physics&stage=high)
    await page.goto(`${BASE_URL}/experiments?subject=physics&stage=high`, { waitUntil: "networkidle" });
    await page.waitForSelector("main button h2", { timeout: 15000 });
    const highPhysCount = await page.locator("main button h2").count();
    assert.equal(highPhysCount, 10, `Expected 10 high physics experiments, got ${highPhysCount}`);

    // Verify all 10 visible preview images loaded
    const imgStatus = await page.evaluate(() =>
      Array.from(document.querySelectorAll("main button img")).map((img) => ({
        src: img.getAttribute("src"),
        ok: img.complete && img.naturalWidth > 0,
      }))
    );
    assert.ok(imgStatus.every((i) => i.ok), `Some preview images failed to load: ${JSON.stringify(imgStatus)}`);

    // Switch subject tabs & stages to verify all 4 subjects work
    const tabExpectations = [
      { tab: "化学", stage: "初中", minCount: 45 },
      { tab: "生物", stage: "高中", minCount: 10 },
      { tab: "地理", stage: "高中", minCount: 8 },
      { tab: "物理", stage: "高中", minCount: 10 },
    ];
    for (const { tab, stage, minCount } of tabExpectations) {
      await page.getByRole("tab", { name: tab }).click();
      await page.getByRole("button", { name: stage, exact: true }).click();
      await page.waitForTimeout(300);
      const count = await page.locator("main button h2").count();
      assert.ok(count >= minCount, `Subject ${tab} (${stage}) returned ${count} cards, expected >= ${minCount}`);
    }
    console.log("[UI] Experiments plaza (/experiments) & all 4 subject tabs verified.");

    // 3. Verify representative 3D experiments across all 4 subjects
    const pick = (subj, stage) => experiments.find((e) => e.subject === subj && e.stage === stage) || experiments.find((e) => e.subject === subj);
    const samples = [
      experiments.find((e) => e.id === "high-phys-ticker"),
      pick("chemistry", "junior"),
      pick("biology", "high"),
      experiments.find((e) => e.id === "geo-moon-phases") || pick("geography", "high"),
    ].filter(Boolean);

    for (const exp of samples) {
      await page.goto(`${BASE_URL}/experiment/${exp.id}`, { waitUntil: "networkidle" });
      await page.waitForSelector("canvas", { timeout: 20000 });
      await page.waitForSelector('[data-testid="experiment-result"]', { timeout: 10000 });
      const title = await page.textContent("h1");
      assert.equal(title.trim(), exp.title);
      const canvasBox = await page.locator("canvas").first().boundingBox();
      assert.ok(canvasBox && canvasBox.width > 200 && canvasBox.height > 200, `Canvas too small on ${exp.id}`);
      console.log(`[3D] Verified ${exp.subject}/${exp.stage}: ${exp.id} (${exp.title})`);
    }

    // 4. Test interactive parameter change + recording data on high-phys-ticker
    await page.goto(`${BASE_URL}/experiment/high-phys-ticker`, { waitUntil: "networkidle" });
    await page.waitForSelector('[data-testid="experiment-result"]', { timeout: 20000 });
    const beforeVal = await page.textContent('[data-testid="experiment-result"]');
    await page.getByRole("button", { name: "陡坡全段" }).click();
    await page.waitForTimeout(400);
    const afterVal = await page.textContent('[data-testid="experiment-result"]');
    assert.notEqual(beforeVal, afterVal, "Preset click should update physics result");
    await page.getByRole("button", { name: "记录当前数据" }).click();
    const rowCount = await page.locator("tbody tr").count();
    assert.equal(rowCount, 1, "Recording data should add 1 table row");
    console.log(`[Interaction] Preset & data recording verified (${beforeVal} -> ${afterVal}).`);

    // 5. Privacy page
    await page.goto(`${BASE_URL}/privacy`, { waitUntil: "networkidle" });
    assert.ok((await page.textContent("h1")).includes("隐私说明"));

    // 6. Account login + Admin dashboard (/account -> /admin)
    await page.goto(`${BASE_URL}/account`, { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "邮箱登录" }).click();
    await page.locator('input[type="email"]').fill("admin@zhiliao.local");
    await page.locator('input[type="password"]').fill("admin123");
    await page.locator('form button[type="submit"]').click();
    await page.waitForTimeout(500);
    await page.goto(`${BASE_URL}/admin`, { waitUntil: "networkidle" });
    await page.waitForSelector(".analytics-kpis", { timeout: 10000 });
    console.log("[Admin] Account login & admin analytics dashboard verified.");

    assert.equal(pageErrors.length, 0, `Page errors: ${pageErrors.join("; ")}`);
    assert.equal(consoleErrors.length, 0, `Console errors: ${consoleErrors.join("; ")}`);
    assert.equal(failedRequests.length, 0, `Failed HTTP requests: ${failedRequests.join("; ")}`);
    console.log("[Browser] Zero page errors, zero console errors, zero failed requests.");
  } finally {
    await browser.close();
  }
}

async function main() {
  const tmpState = path.join(ROOT_DIR, "tests", `.tmp-state-${Date.now()}.json`);
  const srv = spawn(process.execPath, ["server.mjs", "--port", String(PORT)], {
    cwd: ROOT_DIR,
    env: { ...process.env, ZHILAO_STATE_FILE: tmpState },
    stdio: ["ignore", "pipe", "pipe"],
  });
  let logs = "";
  srv.stdout.on("data", (d) => (logs += d.toString()));
  srv.stderr.on("data", (d) => (logs += d.toString()));

  try {
    await waitForServer(BASE_URL);
    const experiments = await runApiChecks();
    await runBrowserChecks(experiments);
    console.log("ALL REPLICA VERIFICATION CHECKS PASSED.");
  } catch (err) {
    console.error("VERIFICATION FAILED:", err);
    console.error("Server logs:\n" + logs);
    process.exitCode = 1;
  } finally {
    srv.kill();
    if (fs.existsSync(tmpState)) fs.unlinkSync(tmpState);
  }
}

main();
