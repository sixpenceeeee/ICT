# 细线几何/光线指示箭头（`LineArrow2D` / `line-arrow-2d`）

## 职责

用于光学光线反射、折射路径标示的纤细箭头组件。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `LineArrow2D`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `from` | `vec3` | `[-0.8,0.5,0]` | 起点 |
| `to` | `vec3` | `[0.8,0.5,0]` | 终点 |
| `color` | `string` | `"#e6b965"` | 线条色 |

### 调用方式

```js
import { mount, LineArrow2D } from "./3D/components/apparatus/line-arrow-2d/index.js";
const ctrl = mount("#stage", { props: {"from":[-0.8,0.5,0],"to":[0.8,0.5,0],"color":"#e6b965"} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（实验台、标注与通用原语）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `de`）。
- 关联实验场景：`resistance-motion`、`maxwell-wheel`、`inertia-card`、`friction-measure`、`friction-board`、`friction-stack`、`action-reaction`、`shaped-vessels`、`mirror-3d`、`lever-equilibrium` 等共 41 项。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
