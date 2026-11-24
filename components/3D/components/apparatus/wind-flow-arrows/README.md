# 立体大气环流 / 洋流动态箭头场（`WindFlowArrows` / `wind-flow-arrows`）

## 职责

沿平滑空间曲线高速推进的 InstancedMesh 大气/热力环流与表深层洋流三维矢流场。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `WindFlowArrows`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `routes` | `object[]` | `[]` | 三维流线数组 [{ points, color, speed }] |
| `scale` | `number` | `1.4` | 箭矢放大系数 |

### 调用方式

```js
import { mount, WindFlowArrows } from "./3D/components/apparatus/wind-flow-arrows/index.js";
const ctrl = mount("#stage", { props: {"scale":1.4,"routes":[{"points":[[-1.8,0.35,0.5],[-0.5,0.95,0.1],[0.9,0.7,-0.3],[1.9,0.2,-0.6]],"color":"#79d8f0","speed":0.25},{"points":[[1.9,1.1,0.4],[0.5,0.4,0.1],[-0.8,0.65,-0.2],[-1.8,1.2,-0.5]],"color":"#ffab70","speed":0.22}]} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（地理天体与地形模型）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `bi`）。
- 关联实验场景：`geo-breezes`、`geo-global-circulation`、`geo-ocean-currents`。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
