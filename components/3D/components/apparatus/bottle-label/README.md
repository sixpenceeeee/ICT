# 试剂标签牌（`BottleLabel` / `bottle-label`）

## 职责

基于 CanvasTexture 的高清晰度玻璃器材平面标签贴片。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `BottleLabel`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `text` | `string` | `"NaOH 溶液"` | 显示文字 |
| `width` | `number` | `0.9` | 标签宽度 |

### 调用方式

```js
import { mount, BottleLabel } from "./3D/components/apparatus/bottle-label/index.js";
const ctrl = mount("#stage", { props: {"text":"NaOH 溶液","width":0.9} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（实验台、标注与通用原语）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `zx`）。
- 关联实验场景：`bio-leaf-starch`、`chem-iron-burn`、`chem-reduction`、`chem-golden-rain`、`chem-snake`、`chem-water-smoke`、`chem-extinguisher`、`chem-peroxide-co2`、`bio-pigments`、`chem-hydrogen-peroxide` 等共 26 项。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
