# 褶皱背斜/向斜与断层地质模型（`FoldsFaultsModel` / `folds-faults-model`）

## 职责

高清多色沉积岩层褶皱挤压弯折与上下盘正/逆断层滑移地质构造剖面模型。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `FoldsFaultsModel`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `mode` | `number` | `0` | 地质构造模式 0=背斜向斜褶皱 1=正逆断层地垒地堑 |
| `intensity` | `number` | `65` | 地质挤压/错动形变程度 0~100 |

### 调用方式

```js
import { mount, FoldsFaultsModel } from "./3D/components/apparatus/folds-faults-model/index.js";
const ctrl = mount("#stage", { props: {"mode":0,"intensity":65} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（地理天体与地形模型）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `LabBench`）。
- 关联实验场景：`geo-folds-faults`。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
