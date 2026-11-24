# 直流电流表（`Ammeter` / `ammeter`）

## 职责

独立封装的直流电流表组件（含 0~0.6A / 0~3A 动态刻度表盘、偏转指针与红黑接线柱）。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `Ammeter`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `value` | `number` | `0.36` | 表盘电流读数 (A) |
| `max` | `number` | `0.6` | 量程上限，常见 0.6 或 3 (A) |
| `title` | `string` | `"直流电流表"` | 表盘标题 |
| `size` | `number` | `1.1` | 表头宽度尺寸 |
| `terminals` | `boolean` | `true` | 是否显示红黑接线柱 |
| `at` | `vec3` | `[0,0,0]` | 世界坐标位置 |

### 调用方式

```js
import { mount, Ammeter } from "./3D/components/apparatus/ammeter/index.js";
const ctrl = mount("#stage", { props: {"value":0.36,"max":0.6,"title":"直流电流表","size":1.1,"terminals":true} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（电学与磁学）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `Hu`）。
- 关联实验场景：`lamp-power`、`ammeter`。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
