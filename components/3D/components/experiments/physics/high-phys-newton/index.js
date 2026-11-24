import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "high-phys-newton",
  "sceneId": "high-phys-newton",
  "title": "探究加速度与物体受力、物体质量的关系",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "high",
  "stageZh": "高中",
  "topic": "牛顿运动定律",
  "access": "guest",
  "summary": "",
  "model": "风扇小车 · 固定观测时段的控制变量实验",
  "goal": "固定质量改变合力，再固定合力改变质量，比较速度—时间图线的斜率。",
  "camera": [
    -0.75,
    4.72,
    10.2
  ],
  "target": [
    -0.05,
    1.23,
    0.06
  ],
  "defaults": {
    "force": 0.8,
    "mass": 0.75,
    "progress": 74
  },
  "fields": [
    {
      "key": "force",
      "label": "水平合力",
      "min": 0.2,
      "max": 1.5,
      "step": 0.05,
      "unit": "N"
    },
    {
      "key": "mass",
      "label": "小车与配重总质量",
      "min": 0.5,
      "max": 1.5,
      "step": 0.25,
      "unit": "kg"
    },
    {
      "key": "progress",
      "label": "观察进度",
      "min": 0,
      "max": 100,
      "step": 2,
      "unit": "%"
    }
  ],
  "presets": [
    {
      "label": "基准组",
      "values": {
        "force": 0.6,
        "mass": 0.75,
        "progress": 100
      }
    },
    {
      "label": "合力加倍",
      "values": {
        "force": 1.2,
        "mass": 0.75,
        "progress": 100
      }
    },
    {
      "label": "质量加倍",
      "values": {
        "force": 0.6,
        "mass": 1.5,
        "progress": 100
      }
    }
  ],
  "headers": [
    "水平合力/N",
    "总质量/kg",
    "时刻/s",
    "速度/(m/s)",
    "位移/m",
    "加速度/(m/s²)"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "ScaleRuler",
    "DynamicsCart",
    "TiltedRamp",
    "SupportBracket",
    "LabBench",
    "PhysicsLabBench",
    "InstrumentSignPlate",
    "LabelBadge",
    "DraggableHandle",
    "OverlayPlot",
    "LineArrow2D",
    "MetalBlock",
    "MachinedBlock",
    "CylinderRod",
    "MetalCylinder",
    "Polyline3D"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L19987"
};

export const experiment = {
  ...experimentConfig,
  Scene,
};

export function mount(container, options = {}) {
  return mountExperiment(experiment, container, options);
}

export { Scene, Viewport3D };
export default experiment;
