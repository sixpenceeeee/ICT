# 平面镜虚像的可见范围与观察位置（`mirror-3d`）

## 职责

独立封装的「平面镜虚像的可见范围与观察位置」（物理 · 初中 · 光与成像）3D 交互实验组件模块，供外部工程与 Agent 按单实验粒度直接引入、渲染或调用求解模型。

## 内容与接口

- [`index.js`](index.js)：统一组件入口，导出 `experiment`、`Scene`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`scene.js`](scene.js)：React Three Fiber 三维交互场景 `Scene`（提取自原 `lab-workspace` 第 41313 行）
- [`model.js`](model.js)：实验参数、预设、原理、`result()` 与 `record()` 仿真模型 `experimentConfig`
- [`manifest.json`](manifest.json)：Agent 机读参数/表头/器材契约

### 可调参数

- `distance`（物体中心距镜面）：20 ~ 40 cm
- `objectZ`（物体横向位置）：-20 ~ 20 cm
- `eyeDistance`（眼位距镜面）：50 ~ 80 cm
- `eyeZ`（眼位横向位置）：-80 ~ 80 cm
- `eyeHeight`（眼位高于台面）：20 ~ 65 cm
- `mirrorWidth`（镜面宽度）：20 ~ 60 cm

### 复用的共享 3D 器材

- `ScaleRuler`、`PlaneMirror`、`LabBench`、`LabelBadge`、`ActionButton`、`LineArrow2D`、`MetalBlock`、`CylinderRod`、`Polyline3D`（定义见 [apparatus](../../../apparatus/README.md)）

## 与上下层的关系

- 所属学科目录：[物理实验列表](../README.md)；依赖共享运行时 [`_shared/runtime.js`](../../../_shared/runtime.js)。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 AST 自动抽离；本包为生成产物，请勿手改。
