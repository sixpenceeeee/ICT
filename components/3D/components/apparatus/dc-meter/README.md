# 通用直流电流/电压表（`DCMeter` / `dc-meter`）

## 职责

通用直流电表原语（Hu），支持切换 A / V 单位与任意满量程。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `DCMeter`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `value` | `number` | `0.45` | 表盘示数 |
| `max` | `number` | `1` | 满量程 |
| `unit` | `string` | `"A"` | 单位 'A' 或 'V' |
| `title` | `string` | `"直流电表"` | 表盘名称 |
| `size` | `number` | `1.1` | 尺寸缩放 |
| `terminals` | `boolean` | `true` | 显示接线柱 |

### 调用方式

```js
import { mount, DCMeter } from "./3D/components/apparatus/dc-meter/index.js";
const ctrl = mount("#stage", { props: {"value":0.45,"max":1,"unit":"A","title":"直流电表","size":1.1,"terminals":true} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（电学与磁学）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `Hu`）。
- 关联实验场景：`lamp-power`、`ammeter`、`pressure`。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
