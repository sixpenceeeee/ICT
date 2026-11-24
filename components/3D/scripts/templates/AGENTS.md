# AGENTS.md — 3D 组件包调用契约

本文件给自动化 Agent 读。目标是：**不读源码也能正确发现、加载、挂载、改参、卸载组件**。

> 路径约定：下文示例假设本目录被放在 `<项目>/components/`。若把它直接当项目根用，去掉 `components/` 前缀即可。

## 0. 先读索引，不要猜 id

```js
// 包放在 <项目>/components/ 时；若本目录就是项目根，把前缀去掉即可
const catalog = await (await fetch("./components/catalog.json")).json();
```

- 器材清单：`catalog.apparatus[]`（共 __TOTAL__ 件）
- 实验清单：`catalog.experiments[]`（共 __EXPERIMENTS__ 套）
- 每项都带 `id`、中文名、分类、`defaults`、`propsSchema`、入口路径。

**硬规则：`id` 只能来自索引，禁止凭中文名拼写猜测。**

## 1. 发现

```js
import { listApparatus, listExperiments } from "./components/index.js";

const devices = listApparatus({ category: "electricity" });      // 分类筛选
const junior  = listExperiments({ subject: "physics", stage: "junior" });
```

`listApparatus` 的 filter：`{ category, discipline }`；`category` 取值：
`electricity | mechanics | optics | chemistry | biology | geography | common`。

## 2. 加载与挂载

```js
import { loadApparatus, mountApparatusById } from "./components/index.js";

const mod = await loadApparatus("voltmeter");        // 抛错即 id 不存在
const ctrl = await mountApparatusById("voltmeter", document.querySelector("#stage"), {
  props: { value: 2.4, max: 3 },
  showBench: true,          // 可选，默认取 manifest.showBench
});
```

- `container` 必须是**已有宽高**的 DOM 元素；给容器设 `width/height` 后再挂载。
- 同一容器同时只放一个舞台：切换前先 `ctrl.unmount()`。

## 3. 改参与控制

```js
ctrl.setProps({ value: 1.2 });   // 键名、取值类型以 propsSchema 为准
ctrl.getProps();                 // 当前参数
ctrl.reset();                    // 恢复 defaults
ctrl.resetCamera();
ctrl.setBench(false);
ctrl.unmount();                  // 必须调用
```

`propsSchema[].type`：`number` | `string` | `boolean` | `vec3`（`[x,y,z]` 数组）。
`type` 为 `any` / `function` 的字段不要自动填充。

实验控制器额外有：`setParams(patch)`、`evaluate()`、`record()`。

## 4. 最小安全序列

```js
const item = catalog.apparatus.find((a) => a.id === wantedId);
if (!item) throw new Error("unknown apparatus: " + wantedId);

const container = document.querySelector("#stage");
const ctrl = await mountApparatusById(item.id, container, { props: item.defaults });
try {
  // ... 业务
} finally {
  ctrl.unmount();
}
```

## 5. 错误语义

| 现象 | 原因 | 处理 |
|---|---|---|
| `Unknown apparatus component: <id>` | id 不在索引里 | 回索引按中文名/分类重新选 |
| 挂载后无 canvas | 容器宽高为 0 | 先设置容器尺寸，再挂载 |
| 控制台 404 / 模块加载失败 | 用 `file://` 打开模块化 ESM | 起 HTTP 服务（`node serve.mjs`）；人手直开请用 `gallery-standalone.html` |
| 参数无效果 | 键名不在 `propsSchema` | 以 manifest 的 key 为准 |

## 6. 约束

- 仅浏览器端 ESM，不支持 Node/SSR；Node 侧只读 `catalog.json` 做规划。
- 包内已内置 React/Three/vendor/贴图，**不发起外网请求**。
- 不要手改 `components/` 下的产物；需要改组件时回源仓库改 `scripts/apparatus_src/`。
