# 3D 空间折线 / 悬绳（`Polyline3D` / `polyline-3d`）

## 职责

用于光线路径、绳索、磁感线与参考虚线的三维折线组件。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `Polyline3D`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `points` | `vec3[]` | `[[-0.8,0.2,0],[0.85,0.75,0]]` | 折线顶点序列 |
| `color` | `string` | `"#ffcf65"` | 线条颜色 |
| `lineWidth` | `number` | `2.5` | 线宽 |

### 调用方式

```js
import { mount, Polyline3D } from "./3D/components/apparatus/polyline-3d/index.js";
const ctrl = mount("#stage", { props: {"points":[[-0.8,0.2,0.2],[-0.2,0.65,-0.15],[0.4,0.35,0.15],[0.85,0.75,0]],"color":"#ffcf65","lineWidth":2.5} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（实验台、标注与通用原语）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `q`）。
- 关联实验场景：`bio-leaf-structure`、`bio-leaf-starch`、`bio-breathing`、`chem-iron-burn`、`resistance-motion`、`maxwell-wheel`、`galileo-incline`、`inertia-card`、`inertia-cart`、`friction-measure` 等共 81 项。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
