# 光学等边三棱镜与载物台（`TriangularPrism` / `triangular-prism`）

## 职责

色散折射透明等边三角形玻璃三棱镜与精密旋台底座（源自 prism 场景）。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `TriangularPrism`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `ior` | `number` | `1.52` | 玻璃折射率（默认冕牌玻璃 1.52） |

### 调用方式

```js
import { mount, TriangularPrism } from "./3D/components/apparatus/triangular-prism/index.js";
const ctrl = mount("#stage", { props: {"ior":1.52} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（光学仪器）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `R`）。
- 关联实验场景：`prism`。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
