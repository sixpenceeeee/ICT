# 人类心脏四腔立体解剖模型（`BioHeartModel` / `bio-heart-model`）

## 职责

包含左右心房心室、主动脉/肺动脉、瓣膜以及体/肺循环动脉血流粒子动画的心脏立体模型。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `BioHeartModel`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `spread` | `number` | `35` | 心房心室前壁展开观察量 (0~100) |
| `part` | `number` | `0` | 解剖结构焦点 0~6 |

### 调用方式

```js
import { mount, BioHeartModel } from "./3D/components/apparatus/bio-heart-model/index.js";
const ctrl = mount("#stage", { props: {"spread":35,"part":0} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（生物解剖与显微模型）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `y`）。
- 关联实验场景：`bio-heart`。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
