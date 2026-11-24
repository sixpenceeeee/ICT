# 生物解剖组织着色单元（`BioVesselMesh` / `bio-vessel-mesh`）

## 职责

为自定义生物解剖 BufferGeometry 赋能次表面微光生物组织材质的通用容器。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `BioVesselMesh`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `kind` | `string` | `"vascular"` | 材质分类 'vascular' | 'bone' | 'petal' | 'epidermis' | 'plastid' |

### 调用方式

```js
import { mount, BioVesselMesh } from "./3D/components/apparatus/bio-vessel-mesh/index.js";
const ctrl = mount("#stage", { props: {"kind":"vascular","transparent":false} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（生物解剖与显微模型）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `me`）。
- 关联实验场景：`bio-plant-cell`、`bio-animal-cell`、`bio-seed`、`bio-flower`、`bio-root-tip`、`bio-membrane`、`bio-mitosis`、`bio-meiosis`、`bio-dna-replication`、`bio-protein` 等共 14 项。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
