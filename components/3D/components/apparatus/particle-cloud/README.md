# 气泡 / 烟雾 / 火星动态粒子（`ParticleCloud` / `particle-cloud`）

## 职责

基于 InstancedMesh 的轻量高频化学反应粒子喷涌组件。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `ParticleCloud`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `count` | `number` | `36` | 粒子数目 |
| `color` | `string` | `"#9ee5f5"` | 粒子颜色 |
| `kind` | `string` | `"bubbles"` | 'bubbles' | 'sparks' | 'dust' | 'crystals' |

### 调用方式

```js
import { mount, ParticleCloud } from "./3D/components/apparatus/particle-cloud/index.js";
const ctrl = mount("#stage", { props: {"count":36,"color":"#9ee5f5","height":1.6,"radius":0.35,"kind":"bubbles"} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（化学器皿与加热）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `wt`）。
- 关联实验场景：`chem-oxygen`、`chem-iron-burn`、`chem-electrolysis`、`chem-dust`、`chem-reduction`、`chem-golden-rain`、`chem-air-oxygen`、`chem-fountain`、`chem-co2`、`chem-extinguisher` 等共 24 项。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
