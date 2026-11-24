# 弯曲玻璃导气管（`GlassTube` / `glass-tube`）

## 职责

支持任意 CatmullRom 空间路径的化学弯折导气管。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `GlassTube`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `points` | `vec3[]` | `[[-0.8,0.9,0],[0.8,0.4,0]]` | 样条弯曲路径点 |
| `radius` | `number` | `0.045` | 导管管径 |
| `color` | `string` | `"#afc9cd"` | 半透玻璃色 |

### 调用方式

```js
import { mount, GlassTube } from "./3D/components/apparatus/glass-tube/index.js";
const ctrl = mount("#stage", { props: {"points":[[-0.8,0.9,0],[-0.4,1.4,0],[0.4,1.4,0],[0.8,0.4,0]],"radius":0.045,"color":"#afc9cd"} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（化学器皿与加热）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `ye`）。
- 关联实验场景：`bio-breathing`、`chem-oxygen`、`chem-electrolysis`、`chem-dust`、`chem-reduction`、`chem-air-oxygen`、`chem-fountain`、`chem-co2`、`chem-extinguisher`、`chem-lime-aging` 等共 25 项。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
