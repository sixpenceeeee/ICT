# 动物细胞三维剖面模型（`AnimalCellModel` / `animal-cell-model`）

## 职责

含细胞膜、线粒体双膜嵴、细胞核核仁与内质网核糖体系统的高精动物细胞模型。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `AnimalCellModel`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `spread` | `number` | `45` | 细胞器展开量 (0~100) |
| `part` | `number` | `0` | 聚焦结构索引 0~5 |

### 调用方式

```js
import { mount, AnimalCellModel } from "./3D/components/apparatus/animal-cell-model/index.js";
const ctrl = mount("#stage", { props: {"spread":45,"part":0} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（生物解剖与显微模型）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `_p`）。
- 关联实验场景：`bio-animal-cell`。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
