# 家庭大功率电热器（`ElectricHeater` / `electric-heater`）

## 职责

带三根石英加热丝与保护网框的家庭大功率电暖器负载模型（源自 household-current）。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `ElectricHeater`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `powered` | `boolean` | `true` | 通电发红热状态 |

### 调用方式

```js
import { mount, ElectricHeater } from "./3D/components/apparatus/electric-heater/index.js";
const ctrl = mount("#stage", { props: {"powered":true} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（电学与磁学）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `V9`）。
- 关联实验场景：`household-current`。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
