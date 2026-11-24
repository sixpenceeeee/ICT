# 核糖体 mRNA 蛋白质翻译复合体（`BioRibosomeTranslation` / `bio-ribosome-translation`）

## 职责

呈现核糖体大小亚基、mRNA 密码子轨道、tRNA 搬运氨基酸脱水缩合肽链的三维模型。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `BioRibosomeTranslation`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `codon` | `number` | `1` | 读码位置 0=AUG 1=GCU 2=UUU 3=UAA |

### 调用方式

```js
import { mount, BioRibosomeTranslation } from "./3D/components/apparatus/bio-ribosome-translation/index.js";
const ctrl = mount("#stage", { props: {"stage":2,"codon":1} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（生物解剖与显微模型）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `y`）。
- 关联实验场景：`bio-protein`。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
