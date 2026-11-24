# 3D 实验组件包（自包含）

本目录是一套**可独立拷贝、独立运行**的 3D 实验组件包：__TOTAL__ 个独立器材 + __EXPERIMENTS__ 套实验场景，全部是浏览器端 ES Module，不依赖仓库里的其他目录，也不需要构建。

- 统一入口：[`index.js`](index.js)
- 全量索引：[`catalog.json`](catalog.json)（机读，Agent 先读它）
- 器材索引：[`apparatus/catalog.json`](apparatus/catalog.json)
- 单件契约：[`apparatus/<id>/manifest.json`](apparatus/voltmeter/manifest.json)
- 单文件直开总览：[`gallery-standalone.html`](gallery-standalone.html)（**推荐直接鼠标双击打开，零服务器**）
- 模块化总览：[`gallery.html`](gallery.html)（配合 `start.bat` / `node serve.mjs`）

## 30 秒跑起来

### 方式 A：直接双击 HTML 看（推荐，免安装任何环境）

**直接鼠标双击 [`gallery-standalone.html`](gallery-standalone.html)** —— 它把全部 __TOTAL__ 个器材、__EXPERIMENTS__ 套实验、Three.js / React 运行时、样式与地理贴图全部打进了单个 HTML 文件，支持浏览器 `file://` 协议直接离线打开。

### 方式 B：用模块化源码目录（供项目集成 / Agent 调用）

**Windows：直接双击 [`start.bat`](start.bat)** —— 自动起服务并打开 `gallery.html`。

其他方式：

```bash
cd components
node serve.mjs          # 默认 http://127.0.0.1:4180
```

打开 `http://127.0.0.1:4180/gallery.html`。

> **为什么不能双击 `gallery.html`**：浏览器禁止 `file://` 页面加载 ES Module（CORS 限制），因此模块化原版需走 HTTP；要双击直开请使用 [`gallery-standalone.html`](gallery-standalone.html)。

## 目录

```
components/
├─ gallery-standalone.html  单文件直开版总览（全量内联，支持 file:// 双击即开）
├─ gallery.html             模块化器材总览页（分类/搜索/点击挂载/改参，需 HTTP）
├─ start.bat / start.sh     双击即用的启动器（自动开浏览器）
├─ serve.mjs                零依赖静态服务
├─ USAGE.md / AGENTS.md     人读说明 / Agent 调用契约
├─ apparatus/
│  ├─ index.js              器材注册表 + APPARATUS_CATALOG + LOADERS
│  ├─ catalog.json          器材索引（含 defaults / propsSchema / camera）
│  └─ <id>/                 每件 4 文件：component.js / index.js / manifest.json / README.md
├─ experiments/<subject>/<scene-id>/   每套 5 文件：index.js / scene.js / model.js / manifest.json / README.md
└─ _shared/
   ├─ runtime.js            React + R3F + Three 运行时与原语（885 导出）
   ├─ lab-kit.js            手写器材共用材质/几何（P.*）
   ├─ vendor/               react-core / three-core / worker（已内置）
   ├─ assets/geography/     地球、月球贴图（已内置）
   └─ lab-workspace.css     舞台样式
```

## 三种调用方式

### 1. 总入口（推荐）

```js
import { listApparatus, loadApparatus, mountApparatusById } from "./components/index.js";

// 发现：按分类/学科筛选
const meters = listApparatus({ category: "electricity", discipline: "physics" });

// 挂载：容器必须是有尺寸的 DOM 元素
const ctrl = await mountApparatusById("voltmeter", document.querySelector("#stage"), {
  props: { value: 2.4, max: 3 },
  showBench: true,
});

ctrl.setProps({ value: 1.2 });   // 实时改参
ctrl.reset();                    // 回到默认参数
ctrl.resetCamera();              // 回到默认机位
ctrl.setBench(false);            // 隐藏实验台
ctrl.unmount();                  // 卸载（务必调用）
```

### 2. 只引一件

```js
import { mount } from "./components/apparatus/voltmeter/index.js";
const ctrl = mount("#stage", { props: { value: 1.8, max: 3 } });
```

### 3. 实验场景

```js
import { listExperiments, mountById, loadExperiment } from "./components/index.js";

const physicsJunior = listExperiments({ subject: "physics", stage: "junior" });
const ctrl = await mountById("lamp-power", document.querySelector("#stage"));
ctrl.setParams({ voltage: 6 });   // 实验参数
ctrl.evaluate();                  // 取当前结果
ctrl.unmount();
```

## API

| 导出 | 作用 |
|---|---|
| `listApparatus(filter?)` | 列出器材，`filter` 支持 `{ category, discipline }` |
| `loadApparatus(id)` | 动态加载单件模块（返回 `{ mount, manifest, Component, ... }`） |
| `mountApparatusById(id, el, opts?)` | 加载并挂载，返回控制器 |
| `APPARATUS_CATALOG` | 器材元数据数组（等价 `apparatus/catalog.json`） |
| `listExperiments(filter?)` | 列出实验，支持 `{ subject, stage, apparatus }` |
| `loadExperiment(sceneId)` / `mountById(sceneId, el, opts?)` | 实验的加载与挂载 |
| `apparatus` | 全部器材组件（命名导出集合） |
| `catalog` | 全量索引对象 |

控制器方法：`setProps(patch)`、`getProps()`、`reset()`、`resetCamera()`、`setBench(bool)`、`unmount()`；实验控制器另有 `setParams` / `evaluate` / `record`。

## manifest 与参数契约

`apparatus/<id>/manifest.json` 的字段：

| 字段 | 说明 |
|---|---|
| `id` / `exportName` / `zhName` | 目录 id、导出名、中文名 |
| `category` / `discipline` | 分类（electricity/mechanics/optics/chemistry/biology/geography/common）与学科 |
| `defaults` | 默认参数，可直接作为 `props` |
| `propsSchema` | `[{ key, type, default, desc }]`，`type` ∈ number/string/boolean/vec3 |
| `camera` / `target` | 默认机位（世界坐标，台面高 0.75） |
| `showBench` / `needsTime` / `interactiveToggle` | 是否带实验台、是否随时间动画、点击切换的字段 |
| `author` | `extracted`（场景抽离）或 `handwritten`（手写） |
| `sourceSymbol` | 抽离件对应的运行时符号；手写件为 `null` |

## Agent 集成顺序

1. 读 `catalog.json`（或 `apparatus/catalog.json`），按 `category` / `zhName` / `description` 选 `id`；
2. `await loadApparatus(id)` 确认存在（不要猜 id）；
3. `await mountApparatusById(id, container, { props })`，`container` 必须有宽高；
4. 需要改参时 `ctrl.setProps(patch)`，键名以 `propsSchema` 为准；
5. 结束时 `ctrl.unmount()`，避免 WebGL 上下文泄漏。

## 环境要求与限制

- 浏览器端 ESM：需要 HTTP 服务（`node serve.mjs` 或任意静态服务器），不支持 `file://`。
- 单页建议只挂一个舞台；切换组件时先 `unmount()` 再挂下一件。
- 包内已内置 React/Three/vendor/贴图，**无外网请求**，可离线运行。
- 不提供 Node/SSR 渲染；Node 侧只用于读 `catalog.json` 做决策。

## 在源仓库里重新生成

本目录是生成产物，不要手改。源码在 `../scripts/apparatus_src/`、元数据在 `../scripts/apparatus_extra.mjs`；改完执行 `npm run components:build`，再 `npm run components:verify`。
