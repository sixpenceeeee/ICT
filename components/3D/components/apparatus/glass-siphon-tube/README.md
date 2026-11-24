# 玻璃/注水虹吸弯管（`GlassSiphonTube` / `glass-siphon-tube`）

## 职责

支持流体压力演示与玻璃管导流双态切换的透明虹吸管。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `GlassSiphonTube`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `glass` | `boolean` | `true` | 半透玻璃外管质感 |
| `water` | `boolean` | `true` | 蓝色充水导通状态 |

### 调用方式

```js
import { mount, GlassSiphonTube } from "./3D/components/apparatus/glass-siphon-tube/index.js";
const ctrl = mount("#stage", { props: {"points":[[-0.7,0.5,0],[-0.3,1.3,0],[0.3,1.3,0],[0.7,0.2,0]],"radius":0.045,"glass":true,"water":true} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（化学器皿与加热）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `Ac`）。
- 关联实验场景：`buoyancy`、`pressure`、`vessels`。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
