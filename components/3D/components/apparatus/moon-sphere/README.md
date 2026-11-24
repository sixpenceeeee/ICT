# 高分辨率月相 3D 月球模型（`MoonSphere` / `moon-sphere`）

## 职责

叠加真实月表全彩图与 LOLA 地形法线高程贴图呈现清晰环形山阴影与地球照灰光的 3D 月球。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `MoonSphere`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `radius` | `number` | `1.65` | 月球半径 |
| `light` | `vec3` | `[0.85,0.2,0.5]` | 日光照射方向向量（控制盈亏月相） |
| `observer` | `boolean` | `false` | 是否为地球观测扁平圆盘模式 |

### 调用方式

```js
import { mount, MoonSphere } from "./3D/components/apparatus/moon-sphere/index.js";
const ctrl = mount("#stage", { props: {"radius":1.65,"light":[0.85,0.2,0.5],"observer":false} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（地理天体与地形模型）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `Vm`）。
- 关联实验场景：`geo-moon-phases`。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
