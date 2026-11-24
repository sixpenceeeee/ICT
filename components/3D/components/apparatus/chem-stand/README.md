# 化学铁架台与铁夹（`ChemStand` / `chem-stand`）

## 职责

带可上下定高十字铁夹与重型底座的化学铁架台。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `ChemStand`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `height` | `number` | `3.2` | 立柱总高 |
| `clampAt` | `number` | `1.8` | 铁夹夹持高度 |
| `arm` | `number` | `0.8` | 悬臂延伸距离 |

### 调用方式

```js
import { mount, ChemStand } from "./3D/components/apparatus/chem-stand/index.js";
const ctrl = mount("#stage", { props: {"height":3.2,"clampAt":1.8,"arm":0.8} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（化学器皿与加热）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `Ge`）。
- 关联实验场景：`bio-leaf-starch`、`chem-oxygen`、`chem-iron-burn`、`chem-electrolysis`、`chem-reduction`、`chem-fountain`、`chem-water-smoke`、`chem-wax-melting`、`chem-peroxide-co2`、`chem-hydrogen-peroxide` 等共 30 项。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
