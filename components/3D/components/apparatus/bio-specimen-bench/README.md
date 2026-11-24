# 生物解剖/标本台（`BioSpecimenBench` / `bio-specimen-bench`）

## 职责

柔光浅色质感解剖与微观标本观察底台。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `BioSpecimenBench`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `width` | `number` | `5.8` | 标本台宽度 |
| `depth` | `number` | `3` | 标本台深度 |

### 调用方式

```js
import { mount, BioSpecimenBench } from "./3D/components/apparatus/bio-specimen-bench/index.js";
const ctrl = mount("#stage", { props: {"width":5.8,"depth":3} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（实验台、标注与通用原语）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `Vu`）。
- 关联实验场景：`bio-leaf-structure`、`bio-plant-cell`、`bio-animal-cell`、`bio-seed`、`bio-flower`、`bio-root-tip`、`bio-membrane`、`bio-mitosis`、`bio-meiosis`、`bio-dna-replication` 等共 15 项。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
