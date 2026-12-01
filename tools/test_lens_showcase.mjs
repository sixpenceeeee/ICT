import fs from 'node:fs/promises';
import path from 'node:path';
import { createRequire } from 'node:module';

const playwrightRoot = process.env.PLAYWRIGHT_CORE;
if (!playwrightRoot) throw new Error('PLAYWRIGHT_CORE 未设置');
const { chromium } = createRequire(path.join(playwrightRoot, 'noop.js'))(playwrightRoot);
const root = 'C:/Users/wangq/WorkBuddy/2026-10-18-11-03-28';
const out = path.join(root, 'deliver', '凸透镜成像规律-展示版');
const url = 'http://127.0.0.1:8789/deliver/凸透镜成像规律-展示版/探究凸透镜成像规律-组件装配版.html';
const browser = await chromium.launch({ executablePath: 'C:/Users/wangq/AppData/Local/ms-playwright/chromium-1243/chrome-win64/chrome.exe' });
const page = await browser.newPage({ viewport: { width: 1440, height: 1050 }, deviceScaleFactor: 1 });
const errors = [];
page.on('pageerror', error => errors.push(String(error)));
await page.goto(url, { waitUntil: 'networkidle' });
await page.locator('#component-host').waitFor();
await page.waitForFunction(() => document.querySelector('#component-host')?.dataset.components3dMounted === 'true');
const read = async () => page.evaluate(() => ({
  u: document.querySelector('#rg-u').value,
  s: document.querySelector('#rg-s').value,
  v: document.querySelector('#r-v').textContent + ' cm',
  kind: document.querySelector('#r-kind').textContent,
  sharp: document.querySelector('#r-sharp').textContent,
  note: document.querySelector('#hint').textContent,
}));
const reset = page.getByRole('button', { name: '重置', exact: true });
const u = page.locator('#rg-u');
const s = page.locator('#rg-s');
const setCase = async (uValue, screenValue) => { await reset.click(); await u.fill(String(uValue)); await s.fill(String(screenValue)); await page.waitForTimeout(120); return read(); };
const results = { 'u>2f': await setCase(30, 15), 'u=2f': await setCase(20, 20), 'f<u<2f': await setCase(15, 30), 'u<f': await setCase(6, 15) };
await reset.click(); await page.waitForTimeout(180);
const resetState = await read();
await page.screenshot({ path: path.join(out, '截图-默认视角-缩小像.png'), fullPage: false });
const sceneCanvas = page.locator('#component-host canvas').first();
const sceneBox = await sceneCanvas.boundingBox();
let rotatedView = false;
if (sceneBox) {
  await page.mouse.move(sceneBox.x + sceneBox.width * 0.52, sceneBox.y + sceneBox.height * 0.48);
  await page.mouse.down();
  await page.mouse.move(sceneBox.x + sceneBox.width * 0.68, sceneBox.y + sceneBox.height * 0.42, { steps: 8 });
  await page.mouse.up();
  await page.waitForTimeout(180);
  rotatedView = true;
  await page.screenshot({ path: path.join(out, '截图-旋转视角-光线随场景.png'), fullPage: false });
}
await setCase(15, 30);
await page.screenshot({ path: path.join(out, '截图-放大像.png'), fullPage: false });
const mount = await page.locator('#component-host').evaluate(el => ({ ids: el.dataset.components3dIds, mounted: el.dataset.components3dMounted, modules: el.dataset.components3dModules, fallback: el.dataset.components3dProceduralFallback || null }));
await fs.writeFile(path.join(out, '四组实际测试结果.json'), JSON.stringify({ results, resetState, mount, rotatedView, pageErrors: errors }, null, 2), 'utf8');
const md = ['# 《探究凸透镜成像规律》展示版实测结果', '', '| 条件 | u / cm | 理论像距 v | 光屏位置 s | 成像性质 | 清晰度 |', '|---|---:|---:|---:|---|---|', ...Object.entries(results).map(([key, r]) => `| ${key} | ${r.u} | ${r.v} | ${r.s} | ${r.kind} | ${r.sharp} |`), '', `默认/重置：u=${resetState.u} cm，s=${resetState.s} cm，v=${resetState.v}，${resetState.kind}，${resetState.sharp}。`, `实际挂载：${mount.ids}；模块：${mount.modules}；程序化回退：${mount.fallback || '无'}。`, `页面运行时错误：${errors.length ? errors.join('；') : '无'}。`].join('\n');
await fs.writeFile(path.join(out, '四组实际测试结果.md'), md, 'utf8');
console.log(JSON.stringify({ results, resetState, mount, pageErrors: errors }, null, 2));
await browser.close();
