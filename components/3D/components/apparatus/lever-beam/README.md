# 带刻度杠杆横梁（`LeverBeam` / `lever-beam`）

## 职责

含等分刻线、左右平衡螺母与挂载挂钩的杠杆横梁组件。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `LeverBeam`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `leftMass` | `number` | `2` | 左侧钩码数 |
| `rightMass` | `number` | `2` | 右侧钩码数 |
| `leftArm` | `number` | `0.6` | 左侧力臂 |
| `rightArm` | `number` | `0.6` | 右侧力臂 |
| `tilt` | `number` | `0` | 横梁倾角（弧度） |

### 调用方式

```js
import { mount, LeverBeam } from "./3D/components/apparatus/lever-beam/index.js";
const ctrl = mount("#stage", { props: {"leftMass":2,"rightMass":2,"leftArm":0.6,"rightArm":0.6,"tilt":0} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（力学与测量）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `J4`）。
- 关联实验场景：`lever`。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
