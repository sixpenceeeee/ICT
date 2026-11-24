# 人类眼球与晶状体成像模型（`BioEyeModel` / `bio-eye-model`）

## 职责

高精度人眼解剖模型，含角膜、虹膜、变形晶状体、睫状体悬韧带与视神经。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `BioEyeModel`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `spread` | `number` | `40` | 巩膜脉络膜视网膜剖开展开度 (0~100) |
| `eyeNear` | `number` | `0` | 晶状体近视调节模式 0/1 |

### 调用方式

```js
import { mount, BioEyeModel } from "./3D/components/apparatus/bio-eye-model/index.js";
const ctrl = mount("#stage", { props: {"spread":40,"part":0,"eyeNear":0} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（生物解剖与显微模型）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `y`）。
- 关联实验场景：`bio-eye`。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
