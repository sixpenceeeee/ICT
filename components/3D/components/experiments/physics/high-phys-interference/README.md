# 用双缝干涉实验测量光的波长（`high-phys-interference`）

## 职责

独立封装的「用双缝干涉实验测量光的波长」（物理 · 高中 · 波动光学）3D 交互实验组件模块，供外部工程与 Agent 按单实验粒度直接引入、渲染或调用求解模型。

## 内容与接口

- [`index.js`](index.js)：统一组件入口，导出 `experiment`、`Scene`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`scene.js`](scene.js)：React Three Fiber 三维交互场景 `Scene`（提取自原 `lab-workspace` 第 20576 行）
- [`model.js`](model.js)：实验参数、预设、原理、`result()` 与 `record()` 仿真模型 `experimentConfig`
- [`manifest.json`](manifest.json)：Agent 机读参数/表头/器材契约

### 可调参数

- `color`（激光颜色）：0 ~ 2 
- `separation`（双缝间距 d）：0.28 ~ 0.58 mm
- `length`（双缝到光屏 L）：0.6 ~ 1.4 m
- `order`（目标亮纹级次 n）：1 ~ 3 级
- `reading`（游标距中央亮纹）：0 ~ 10 mm

### 复用的共享 3D 器材

- `ScaleRuler`、`SupportBracket`、`KnobWheel`、`LabBench`、`PhysicsLabBench`、`InstrumentSignPlate`、`LabelBadge`、`DraggableHandle`、`OverlayPlot`、`MetalBlock`、`MachinedBlock`、`CylinderRod`、`MetalCylinder`、`Polyline3D`、`DoubleSlitScreen`、`InterferenceFringePlate`、`OpticalSlideHolder`（定义见 [apparatus](../../../apparatus/README.md)）

## 与上下层的关系

- 所属学科目录：[物理实验列表](../README.md)；依赖共享运行时 [`_shared/runtime.js`](../../../_shared/runtime.js)。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 AST 自动抽离；本包为生成产物，请勿手改。
