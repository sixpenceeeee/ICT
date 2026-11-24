# 标本说明标牌（`SpecimenNamePlate` / `specimen-name-plate`）

## 职责

立于标本台前方用于命名实验对象的浅绿标牌。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `SpecimenNamePlate`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `text` | `string` | `"生物显微切面"` | 标本名 |
| `width` | `number` | `1.5` | 牌面宽度 |

### 调用方式

```js
import { mount, SpecimenNamePlate } from "./3D/components/apparatus/specimen-name-plate/index.js";
const ctrl = mount("#stage", { props: {"text":"生物显微切面","width":1.5,"height":0.32,"color":"#bfd8ce"} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（实验台、标注与通用原语）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `xn`）。
- 关联实验场景：`prism-pressure`、`stacked-pressure`、`equal-force-cut`、`equal-pressure-cut`、`shaped-vessels`。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
