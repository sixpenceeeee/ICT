# 精密电子天平（`ElectronicBalance` / `electronic-balance`）

## 职责

带金属秤盘与 LCD 绿屏数显窗的精密实验电子天平（源自 chem-copper-mass）。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `ElectronicBalance`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `grams` | `number|string` | `108.5` | 液晶读数克数（传字符串可直接显示自定义字符） |

### 调用方式

```js
import { mount, ElectronicBalance } from "./3D/components/apparatus/electronic-balance/index.js";
const ctrl = mount("#stage", { props: {"grams":108.5} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（化学器皿与加热）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `Gj`）。
- 关联实验场景：`chem-copper-mass`。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
