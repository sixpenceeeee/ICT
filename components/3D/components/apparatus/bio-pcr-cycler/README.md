# PCR 热循环仪与 DNA 扩增模型（`BioPCRCycler` / `bio-pcr-cycler`）

## 职责

结合热循环仪 12 孔铝槽 PCR 管阵列与分子尺度引物延伸双链 DNA 的生科仪器模型。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `BioPCRCycler`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `stage` | `number` | `2` | 温度阶段 0=95℃变性 1=55℃退火 2=72℃延伸 |
| `cycles` | `number` | `3` | PCR 循环次数 (0~15) |

### 调用方式

```js
import { mount, BioPCRCycler } from "./3D/components/apparatus/bio-pcr-cycler/index.js";
const ctrl = mount("#stage", { props: {"stage":2,"cycles":3,"primers":1} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（生物解剖与显微模型）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `y`）。
- 关联实验场景：`bio-pcr`。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
