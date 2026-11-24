# 托盘天平（`PanBalance` / `pan-balance`）

## 职责

完整独立托盘天平：底座、立柱、分度盘指针、横梁平衡螺母、游码标尺与左右金属托盘砝码。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `PanBalance`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `mass` | `number` | `120` | 左盘被测物质量 (g) |
| `weights` | `number` | `120` | 右盘砝码总质量 (g) |
| `rider` | `number` | `0` | 游码示数 0~5 (g) |

### 调用方式

```js
import { mount, PanBalance } from "./3D/components/apparatus/pan-balance/index.js";
const ctrl = mount("#stage", { props: {"mass":120,"weights":120,"rider":0} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（力学与测量）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `$f`）。
- 关联实验场景：`balance`。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
