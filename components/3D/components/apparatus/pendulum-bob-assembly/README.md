# 单摆摆球与摆线组件（`PendulumBobAssembly` / `pendulum-bob-assembly`）

## 职责

包含悬点、摆线、金属摆球与摆弧参考线的单摆摆锤组件。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `PendulumBobAssembly`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `length` | `number` | `1` | 等效摆长比例 |
| `angle` | `number` | `0.25` | 摆角（弧度） |
| `guide` | `boolean` | `true` | 显示摆动轨迹弧线 |
| `showBob` | `boolean` | `true` | 显示金属摆球 |

### 调用方式

```js
import { mount, PendulumBobAssembly } from "./3D/components/apparatus/pendulum-bob-assembly/index.js";
const ctrl = mount("#stage", { props: {"length":1,"angle":0.25,"guide":true,"showBob":true} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（力学与测量）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `q4`）。
- 关联实验场景：`pendulum`。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
