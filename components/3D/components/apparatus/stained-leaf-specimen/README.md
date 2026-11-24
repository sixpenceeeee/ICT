# 光合作用淀粉碘染叶片样本（`StainedLeafSpecimen` / `stained-leaf-specimen`）

## 职责

支持未遮光碘液变蓝 vs 遮光区黄褐色对照的三维立体叶片样本。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `StainedLeafSpecimen`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `color` | `string` | `"#4c8b3d"` | 叶绿素未脱色底色 |
| `covered` | `number` | `0.45` | 铝箔遮光对照区域比例 0~1 |
| `stained` | `boolean` | `true` | 是否滴加碘液显色（见光部分变深蓝） |

### 调用方式

```js
import { mount, StainedLeafSpecimen } from "./3D/components/apparatus/stained-leaf-specimen/index.js";
const ctrl = mount("#stage", { props: {"color":"#4c8b3d","covered":0.45,"stained":true,"positive":true} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（生物解剖与显微模型）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `zc`）。
- 关联实验场景：`bio-leaf-starch`。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
