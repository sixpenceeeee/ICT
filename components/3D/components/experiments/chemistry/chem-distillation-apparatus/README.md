# 蒸馏装置中的冷凝与测温（`chem-distillation-apparatus`）

## 职责

独立封装的「蒸馏装置中的冷凝与测温」（化学 · 初中 · 水、溶液与结晶）3D 交互实验组件模块，供外部工程与 Agent 按单实验粒度直接引入、渲染或调用求解模型。

## 内容与接口

- [`index.js`](index.js)：统一组件入口，导出 `experiment`、`Scene`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`scene.js`](scene.js)：React Three Fiber 三维交互场景 `Scene`（提取自原 `lab-workspace` 第 28839 行）
- [`model.js`](model.js)：实验参数、预设、原理、`result()` 与 `record()` 仿真模型 `experimentConfig`
- [`manifest.json`](manifest.json)：Agent 机读参数/表头/器材契约

### 可调参数

- `water`（初始水质量）：40 ~ 100 g
- `salt`（初始NaCl质量）：1 ~ 4 g
- `fraction`（指定蒸出初始水比例）：10 ~ 40 %
- `cool`（冷却装置工作）：0 ~ 1 
- `heat`（加热）：0 ~ 1 
- `thermometer`（温度计感温端位置）：0 ~ 2 

### 复用的共享 3D 器材

- `HotPlateHeater`、`GlassVessel`、`DistillationFlask`、`GraduatedCylinder`、`LiebigCondenser`、`Thermometer`、`GlassTube`、`RubberStopper`、`ChemStand`、`TestTubeClamp`、`LiquidFill`、`ParticleCloud`、`VaporStream`、`LabBench`、`ChemLabBench`、`LabelBadge`、`ActionButton`、`LineArrow2D`、`MetalBlock`、`CylinderRod`、`Polyline3D`（定义见 [apparatus](../../../apparatus/README.md)）

## 与上下层的关系

- 所属学科目录：[化学实验列表](../README.md)；依赖共享运行时 [`_shared/runtime.js`](../../../_shared/runtime.js)。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 AST 自动抽离；本包为生成产物，请勿手改。
