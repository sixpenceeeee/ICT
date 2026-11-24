/* Delivery checks for generated Three.js experiment pages. */
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

const inventories = {
  'physics-action-reaction': 'lab-bench metal-block metal-block dynamometer-hook dynamometer-hook line-arrow-2d line-arrow-2d',
  'physics-springElasticity': 'lab-bench retort-stand iron-clamp spring-body scale-ruler pointer hooked-weights',
  'physics-buoyancy': 'lab-bench retort-stand spring-dynamometer suspension-line metal-block overflow-cup graduated-cylinder',
  'physics-inclinedPlane': 'lab-bench metal-block metal-block galileo-ramp metal-sphere scale-ruler',
};

const near = (a, b, tolerance = 0.001) => Math.abs(a - b) <= tolerance;

async function verify(page, scene) {
  const host = page.locator('#gallery-components');
  const canvas = host.locator('.scene-shell canvas').first();
  const steps = [];
  async function check(label, operation) {
    try {
      await operation();
      steps.push(label);
    } catch (error) {
      throw new Error(label + '：' + error.message);
    }
  }
  const snapshot = () => host.evaluate(node => node.__assemblyAudit);
  const get = (items, name) => {
    const item = items.find(entry => entry.instance === name);
    assert.ok(item, '缺少器材实例 ' + name);
    return item.props;
  };
  const run = () => page.locator('#gallery-run').click();
  const resultText = () => page.locator('[data-gallery-field="value"]').textContent();
  async function adjust(key, value) {
    const control = page.locator('[data-gallery-range-for="' + key + '"]');
    await control.evaluate((node, next) => {
      node.value = String(next);
      node.dispatchEvent(new Event('input', { bubbles: true }));
    }, value);
  }
  async function nextState(previous) {
    await page.waitForFunction(old => {
      const items = document.querySelector('#gallery-components').__assemblyAudit;
      return items && JSON.stringify(items) !== JSON.stringify(old);
    }, previous);
    return snapshot();
  }
  async function changedImage(previous) {
    const current = await canvas.screenshot();
    assert.ok(!current.equals(previous), 'Three.js 画面没有随操作变化');
  }
  await check('首屏 WebGL 与器材清单', async () => {
    await page.waitForFunction(() => {
      const stage = document.querySelector('#gallery-3d-stage');
      const host = document.querySelector('#gallery-components');
      return stage?.dataset.components3dError === 'true' ||
        (stage?.dataset.componentsReady === 'true' && host?.__assemblyAudit &&
          host.querySelector('.scene-shell')?.dataset.sceneReady === 'true' &&
          (host.dataset.components3dPixels || host.dataset.components3dBlank));
    });
    const stage = page.locator('#gallery-3d-stage');
    assert.equal(await stage.getAttribute('data-scene-id'), scene, '命中了其他场景');
    assert.notEqual(await stage.getAttribute('data-components3d-error'), 'true', '场景装配报错');
    assert.notEqual(await host.getAttribute('data-components3d-blank'), 'true', 'WebGL 首屏为空');
    assert.deepEqual((await snapshot()).map(item => item.id).sort(), inventories[scene].split(' ').sort());
  });

  const initial = await snapshot();
  if (scene === 'physics-action-reaction') {
    await check('两只测力计水平同轴对接，各有支座', async () => {
      const a = get(initial, 'meterA'), b = get(initial, 'meterB');
      assert.deepEqual(a.at, b.at, '两只内端未对齐');
      assert.equal(a.direction, -1);
      assert.equal(b.direction, 1);
      for (const [name, direction] of [['supportA', -1], ['supportB', 1]]) {
        const support = get(initial, name);
        assert.equal(Math.sign(support.at[0] - a.at[0]), direction);
        assert.ok(near(support.at[1] + support.size[1], a.at[1] + 0.25 - 0.33 * 0.65 / 2), '支座未贴住表身');
      }
    });
    await check('拉动、调到 5 N、释放归零', async () => {
      await run();
      const loaded = await nextState(initial);
      assert.equal(await resultText(), 'A = B = 2.0 N');
      const image = await canvas.screenshot();
      await adjust('tension', 5);
      const strong = await nextState(loaded);
      assert.equal(get(strong, 'meterA').value, 5);
      assert.equal(get(strong, 'meterB').value, 5);
      assert.equal(await resultText(), 'A = B = 5.0 N');
      const a = get(strong, 'forceOnA'), b = get(strong, 'forceOnB');
      assert.ok(a.to[0] > a.from[0] && b.to[0] < b.from[0], '箭头方向错误');
      assert.ok(near(a.to[0] - a.from[0], b.from[0] - b.to[0]), '箭头长度不等');
      assert.ok(a.to[0] > get(loaded, 'forceOnA').to[0], '箭头长度未变化');
      await changedImage(image);
      await run();
      const released = await nextState(strong);
      assert.equal(get(released, 'meterA').value, 0);
      assert.equal(get(released, 'meterB').value, 0);
      assert.equal(await resultText(), 'A = B = 0.0 N');
      assert.equal(get(released, 'forceOnA').visible, false);
      assert.equal(get(released, 'forceOnB').visible, false);
    });
  } else if (scene === 'physics-springElasticity') {
    await check('追加钩码，弹簧与指针同步变化', async () => {
      const image = await canvas.screenshot();
      await adjust('mass_g', 300);
      const loaded = await nextState(initial);
      assert.equal(get(loaded, 'hooked-weights').count, 6);
      assert.ok(get(loaded, 'spring-body').stretch > get(initial, 'spring-body').stretch);
      assert.ok(get(loaded, 'pointer').at[1] < get(initial, 'pointer').at[1]);
      await changedImage(image);
    });
    await check('指针在刻度尺前方并覆盖读数范围', async () => {
      const items = await snapshot(), pointer = get(items, 'pointer'), ruler = get(items, 'scale-ruler');
      assert.ok(pointer.at[2] > ruler.at[2], '刻度尺没有位于指针后方');
      assert.ok(pointer.at[1] >= ruler.at[1] && pointer.at[1] <= ruler.at[1] + ruler.length, '指针超出刻度范围');
      assert.ok(ruler.at[0] >= pointer.at[0] && ruler.at[0] <= pointer.at[0] + (pointer.length ?? 0.8), '指针未指向刻度尺');
    });
  } else if (scene === 'physics-buoyancy') {
    await check('改变浸入比例，物块下移且示数减少', async () => {
      const image = await canvas.screenshot();
      await adjust('immersion', 1);
      const immersed = await nextState(initial);
      assert.ok(get(immersed, 'metal-block').at[1] < get(initial, 'metal-block').at[1]);
      assert.ok(get(immersed, 'spring-dynamometer').value < get(initial, 'spring-dynamometer').value);
      await changedImage(image);
    });
    await check('量筒开口承接排水管', async () => {
      const cup = get(initial, 'overflow-cup'), cylinder = get(initial, 'graduated-cylinder');
      // OverflowCup ends at the final point of its built-in spout.
      const outlet = [cup.at[0] + cup.width / 2 + 0.95, cup.at[1] + cup.level - 0.35, cup.at[2] + 0.1];
      assert.ok(cylinder.at[1] + cylinder.height < outlet[1], '量筒开口没有低于出水口');
      assert.ok(Math.hypot(cylinder.at[0] - outlet[0], cylinder.at[2] - outlet[2]) <= (cylinder.radius ?? 0.55), '排水口未对准量筒口');
    });
  } else {
    await check('小球与左侧轨面相切', async () => {
      const ball = get(initial, 'sphere'), ramp = get(initial, 'ramp');
      const [edge, joint] = ramp.points;
      const slope = (joint.surfaceY - edge.surfaceY) / (joint.surfaceX - edge.surfaceX);
      const planeY = ramp.at[1] + ramp.scale * joint.surfaceY + slope * (ball.at[0] - ramp.at[0]);
      const clearance = (ball.at[1] + ball.r - planeY) / Math.hypot(1, slope);
      assert.ok(near(clearance, ball.r), '小球穿入或悬在滑道上方');
    });
    await check('开始演示，小球移动并回到原高度', async () => {
      const image = await canvas.screenshot();
      await run();
      await nextState(initial);
      await changedImage(image);
      await page.waitForFunction(() => window.__GALLERY_RESULT__?.details?.includes('到达首次回升最高点'), null, { timeout: 15000 });
      assert.equal(await resultText(), '12.0 cm');
      await page.locator('#gallery-reset').click();
      await page.waitForFunction(() => window.__GALLERY_RESULT__?.details?.includes('等待释放'));
      await adjust('angle', 0);
      const flat = await nextState(initial);
      const points = get(flat, 'ramp').points;
      assert.ok(near(points[1].surfaceY, points[2].surfaceY), '右坡没有放平');
    });
  }
  return steps;
}

async function main() {
  const [html, scene, executablePath] = process.argv.slice(2);
  assert.ok(inventories[scene], '没有登记浏览器验收规则');
  const browser = await chromium.launch({
    executablePath: executablePath || undefined,
    headless: true,
    args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'],
  });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 1000 } });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.setDefaultTimeout(6000);
    await page.addInitScript(() => { window.__ENABLE_ASSEMBLY_AUDIT__ = true; });
    await page.goto(pathToFileURL(html).href);
    const steps = await verify(page, scene);
    assert.deepEqual(errors, [], '页面存在运行异常');
    console.log(JSON.stringify({ status: 'passed', scene, steps }));
  } finally {
    await browser.close();
  }
}

main().catch(error => {
  console.log(JSON.stringify({ status: 'failed', message: error.message }));
  process.exitCode = 1;
});
