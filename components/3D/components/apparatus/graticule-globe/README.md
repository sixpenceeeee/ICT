# 经纬网球壳框架（含赤道与南北回归线）（`GraticuleGlobe` / `graticule-globe`）

## 职责

精确定位赤道（青色）、本初子午线（金色）及每隔 30° 经纬线的三维经纬球笼。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `GraticuleGlobe`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `radius` | `number` | `1.85` | 球壳经纬网半径 |
| `full` | `boolean` | `true` | true 全经纬网格 / false 仅赤道与回归线 |

### 调用方式

```js
import { mount, GraticuleGlobe } from "./3D/components/apparatus/graticule-globe/index.js";
const ctrl = mount("#stage", { props: {"radius":1.85,"full":true} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（地理天体与地形模型）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `m8`）。
- 关联实验场景：`geo-rotation`、`geo-graticule`。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
