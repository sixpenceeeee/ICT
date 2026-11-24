# 导轨游标标尺（`MetricRailScale` / `metric-rail-scale`）

## 职责

带红色位置指示针的水平导轨标尺组件。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `MetricRailScale`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `zero` | `number` | `-1.4` | 零刻度 X 坐标 |
| `length` | `number` | `2.8` | 标尺长度 |
| `max` | `number` | `100` | 满刻度值 (cm) |
| `pointer` | `number` | `0.2` | 当前红色指针位置 |

### 调用方式

```js
import { mount, MetricRailScale } from "./3D/components/apparatus/metric-rail-scale/index.js";
const ctrl = mount("#stage", { props: {"zero":-1.4,"length":2.8,"max":100,"y":0.04,"z":0,"pointer":0.2} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（力学与测量）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `t1`）。
- 关联实验场景：`friction-measure`、`friction-board`、`friction-stack`、`rolling-friction`。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
