# 测量金属丝的电阻率（`high-phys-resistivity`）

## 职责

独立封装的「测量金属丝的电阻率」（物理 · 高中 · 直流电路）3D 交互实验组件模块，供外部工程与 Agent 按单实验粒度直接引入、渲染或调用求解模型。

## 内容与接口

- [`index.js`](index.js)：统一组件入口，导出 `experiment`、`Scene`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`scene.js`](scene.js)：React Three Fiber 三维交互场景 `Scene`（提取自原 `lab-workspace` 第 20288 行）
- [`model.js`](model.js)：实验参数、预设、原理、`result()` 与 `record()` 仿真模型 `experimentConfig`
- [`manifest.json`](manifest.json)：Agent 机读参数/表头/器材契约

### 可调参数

- `material`（待测材料）：0 ~ 2 
- `length`（两触点间距）：20 ~ 80 cm
- `diameter`（金属丝直径）：0.25 ~ 0.65 mm
- `current`（试验电流）：30 ~ 100 mA

### 复用的共享 3D 器材

- `CompactVoltmeter`、`CompactAmmeter`、`DCSourceBox`、`Micrometer`、`ResistanceWirePost`、`InsulatedWire`、`BindingPost`、`ScaleRuler`、`SupportBracket`、`KnobWheel`、`LabBench`、`PhysicsLabBench`、`InstrumentSignPlate`、`LabelBadge`、`DraggableHandle`、`OverlayPlot`、`MetalBlock`、`MachinedBlock`、`CylinderRod`、`MetalCylinder`（定义见 [apparatus](../../../apparatus/README.md)）

## 与上下层的关系

- 所属学科目录：[物理实验列表](../README.md)；依赖共享运行时 [`_shared/runtime.js`](../../../_shared/runtime.js)。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 AST 自动抽离；本包为生成产物，请勿手改。
