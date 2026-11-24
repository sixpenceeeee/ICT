# 两点间金属连接杆（`CylinderRod` / `cylinder-rod`）

## 职责

自动求解两点间长度与空间四元数朝向的万能圆柱金属杆原语。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `CylinderRod`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `from` | `vec3` | `[-0.7,0.25,0]` | 起点 |
| `to` | `vec3` | `[0.7,0.75,0]` | 终点 |
| `radius` | `number` | `0.04` | 半径 |

### 调用方式

```js
import { mount, CylinderRod } from "./3D/components/apparatus/cylinder-rod/index.js";
const ctrl = mount("#stage", { props: {"from":[-0.7,0.25,0],"to":[0.7,0.75,0],"radius":0.04,"color":"#b2b7c1"} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（实验台、标注与通用原语）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `k`）。
- 关联实验场景：`bio-leaf-structure`、`bio-leaf-starch`、`bio-breathing`、`chem-oxygen`、`chem-iron-burn`、`chem-electrolysis`、`chem-dust`、`chem-reduction`、`chem-golden-rain`、`chem-elements` 等共 110 项。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
