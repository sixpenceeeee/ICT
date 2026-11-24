# 山前冲积扇河谷沉积地貌模型（`AlluvialFanModel` / `alluvial-fan-model`）

## 职责

含高耸分水岭峡谷、山麓扇顶散流分叉河道与扇缘沉积砾石粒序的三维冲积扇模型。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `AlluvialFanModel`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `supply` | `number` | `60` | 山区物源泥沙供输量 |
| `slope` | `number` | `12` | 河谷山口坡降 |

### 调用方式

```js
import { mount, AlluvialFanModel } from "./3D/components/apparatus/alluvial-fan-model/index.js";
const ctrl = mount("#stage", { props: {"supply":60,"slope":12} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（地理天体与地形模型）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `LabBench`）。
- 关联实验场景：`geo-alluvial-fan`。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
