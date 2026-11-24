# 膝关节软骨与韧带解剖模型（`BioJointModel` / `bio-joint-model`）

## 职责

含股骨头、关节窝、关节软骨面、关节囊及十字韧带的可屈曲骨关节解剖模型。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `BioJointModel`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `angle` | `number` | `15` | 膝关节屈曲角度 (0~60°) |
| `spread` | `number` | `25` | 关节囊剖开展开度 |

### 调用方式

```js
import { mount, BioJointModel } from "./3D/components/apparatus/bio-joint-model/index.js";
const ctrl = mount("#stage", { props: {"spread":25,"angle":15,"part":0} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（生物解剖与显微模型）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `y`）。
- 关联实验场景：`bio-joint`。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
