# HUD 实时二维数据曲线窗（`OverlayPlot` / `overlay-plot`）

## 职责

固定在 3D 视口右上角可折叠的 SVG 实时数据散点与折线面板。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `OverlayPlot`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `title` | `string` | `"U - I 伏安特性"` | 图表标题 |
| `axes` | `string[]` | `["U / V","I / A"]` | [横轴名称, 纵轴名称] |
| `range` | `number[]` | `[0,6,0,0.6]` | [xmin, xmax, ymin, ymax] |
| `traces` | `object[]` | `[]` | SVG 曲线/散点序列 |

### 调用方式

```js
import { mount, OverlayPlot } from "./3D/components/apparatus/overlay-plot/index.js";
const ctrl = mount("#stage", { props: {"title":"U - I 伏安特性","axes":["U / V","I / A"],"range":[0,6,0,0.6],"traces":[{"label":"实测曲线","color":"#7fd1ff","points":[[0,0],[1.5,0.15],[3,0.3],[4.5,0.45],[6,0.6]]}]} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（实验台、标注与通用原语）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `Po`）。
- 关联实验场景：`high-phys-ticker`、`high-phys-hooke`、`high-phys-newton`、`high-phys-energy`、`high-phys-projectile`、`high-phys-resistivity`、`high-phys-emf`、`high-phys-induction`、`high-phys-momentum`、`high-phys-interference`。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
