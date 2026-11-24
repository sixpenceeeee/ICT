# 水平拉力测力计挂钩头（`DynamometerHook` / `dynamometer-hook`）

## 职责

用于水平木块/滑轮匀速拉动实验的卧式弹簧测力计组件。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `DynamometerHook`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `value` | `number` | `4.2` | 拉力示数 (N) |
| `max` | `number` | `10` | 最大量程 (N) |
| `direction` | `number` | `1` | 水平拉伸方向（1 或 -1） |

### 调用方式

```js
import { mount, DynamometerHook } from "./3D/components/apparatus/dynamometer-hook/index.js";
const ctrl = mount("#stage", { props: {"value":4.2,"max":10,"direction":1} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（力学与测量）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `Cn`）。
- 关联实验场景：`friction-measure`、`friction-board`、`friction-stack`、`rolling-friction`、`action-reaction`。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
