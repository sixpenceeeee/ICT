# 玻璃反应容器 / 烧杯（`GlassVessel` / `glass-vessel`）

## 职责

高透物理材质玻璃圆筒/反应烧杯，支持嵌套液体、固体粒子与气泡效果。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `GlassVessel`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `radius` | `number` | `0.65` | 容器半径 |
| `height` | `number` | `1.7` | 容器高度 |
| `closedTop` | `boolean` | `false` | 是否封闭顶面 |

### 调用方式

```js
import { mount, GlassVessel } from "./3D/components/apparatus/glass-vessel/index.js";
const ctrl = mount("#stage", { props: {"radius":0.65,"height":1.7,"closedTop":false} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（化学器皿与加热）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `Pe`）。
- 关联实验场景：`bio-leaf-starch`、`chem-oxygen`、`chem-iron-burn`、`chem-electrolysis`、`chem-reduction`、`chem-golden-rain`、`chem-air-oxygen`、`chem-fountain`、`chem-water-smoke`、`chem-co2` 等共 38 项。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
