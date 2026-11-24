# 3D 空间浮动标注牌（`LabelBadge` / `label-badge`）

## 职责

跟随三维锚点随场景投影移动的胶囊型半透明悬浮提示文字。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `LabelBadge`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `children` | `string` | `"3D 空间标注示例"` | 标注文本内容 |
| `tone` | `string` | `"neutral"` | 'neutral' | 'positive' | 'warn' |

### 调用方式

```js
import { mount, LabelBadge } from "./3D/components/apparatus/label-badge/index.js";
const ctrl = mount("#stage", { props: {"children":"3D 空间标注示例","tone":"neutral"} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（实验台、标注与通用原语）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `y`）。
- 关联实验场景：`bio-leaf-structure`、`bio-leaf-starch`、`bio-breathing`、`chem-oxygen`、`chem-iron-burn`、`chem-electrolysis`、`chem-dust`、`chem-reduction`、`chem-golden-rain`、`chem-elements` 等共 139 项。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
