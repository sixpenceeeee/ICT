# 锥形瓶（`ConicalFlask` / `conical-flask`）

## 职责

标准埃伦迈耶锥形瓶，带窄瓶颈磨砂口与液面显示。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `ConicalFlask`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `fill` | `number` | `0.55` | 溶液填充比例 0~1 |
| `color` | `string` | `"#9cc4d1"` | 溶液颜色 |

### 调用方式

```js
import { mount, ConicalFlask } from "./3D/components/apparatus/conical-flask/index.js";
const ctrl = mount("#stage", { props: {"fill":0.55,"color":"#9cc4d1"} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（化学器皿与加热）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `Xo`）。
- 关联实验场景：`chem-co2`、`chem-extinguisher`、`chem-lime-aging`、`chem-hydrogen-peroxide`、`chem-carbon-sulfuric`、`chem-airtightness`、`chem-co2-funnel`、`chem-hydrogen-water`。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
