# 方柱 / 木块原语（`BoxBlock` / `box-block`）

## 职责

支持阴影投射与接收的直角标准立方体原语。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `BoxBlock`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `size` | `vec3` | `[0.8,0.5,0.6]` | 长宽高 |
| `color` | `string` | `"#9c7b56"` | 表面颜色 |

### 调用方式

```js
import { mount, BoxBlock } from "./3D/components/apparatus/box-block/index.js";
const ctrl = mount("#stage", { props: {"size":[0.8,0.5,0.6],"color":"#9c7b56"} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（实验台、标注与通用原语）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `Ve`）。
- 关联实验场景：`friction-measure`、`friction-board`、`friction-stack`、`rolling-friction`、`action-reaction`、`pulley-work`、`household-current`、`elastic-incline`、`lever-equilibrium`、`pulley-comparison` 等共 27 项。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
