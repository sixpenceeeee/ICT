# 固体粉末 / 晶体颗粒堆（`SolidHeap` / `solid-heap`）

## 职责

多面体聚簇形成的化学固体反应物粉末堆积模型。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `SolidHeap`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `radius` | `number` | `0.45` | 铺展半径 |
| `color` | `string` | `"#69324f"` | 粉末颜色 |
| `amount` | `number` | `1` | 堆积余量 0~1 |

### 调用方式

```js
import { mount, SolidHeap } from "./3D/components/apparatus/solid-heap/index.js";
const ctrl = mount("#stage", { props: {"radius":0.45,"color":"#69324f","amount":1} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（化学器皿与加热）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `Nt`）。
- 关联实验场景：`chem-oxygen`、`chem-iron-burn`、`chem-dust`、`chem-reduction`、`chem-golden-rain`、`chem-snake`、`chem-air-oxygen`、`chem-water-smoke`、`chem-copper-mass`、`chem-extinguisher` 等共 22 项。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
