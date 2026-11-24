# 磨口试剂瓶（`ReagentBottle` / `reagent-bottle`）

## 职责

带磨口塞与贴纸标牌的化学标准玻璃试剂瓶。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `ReagentBottle`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `text` | `string` | `"HCl"` | 试剂标签名称 |
| `color` | `string` | `"#715b39"` | 试剂瓶身棕色/无色玻璃色 |

### 调用方式

```js
import { mount, ReagentBottle } from "./3D/components/apparatus/reagent-bottle/index.js";
const ctrl = mount("#stage", { props: {"text":"HCl","color":"#715b39"} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（化学器皿与加热）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `Mt`）。
- 关联实验场景：`bio-leaf-starch`、`chem-iron-burn`、`chem-reduction`、`chem-golden-rain`、`chem-snake`、`chem-water-smoke`、`chem-extinguisher`、`chem-peroxide-co2`、`bio-pigments`、`chem-hydrogen-peroxide` 等共 25 项。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
