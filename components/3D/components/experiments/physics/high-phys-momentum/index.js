import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "high-phys-momentum",
  "sceneId": "high-phys-momentum",
  "title": "验证动量守恒定律",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "high",
  "stageZh": "高中",
  "topic": "碰撞与动量",
  "access": "guest",
  "summary": "",
  "model": "低阻碰撞轨 · 有符号速度与系统动量",
  "goal": "同一条件下分别记录碰撞前后，比较系统的总动量及动能损失。",
  "camera": [
    -0.35,
    4.13,
    9.82
  ],
  "target": [
    0,
    1.26,
    0.1
  ],
  "defaults": {
    "m1": 0.65,
    "m2": 0.45,
    "u1": 1,
    "u2": -0.25,
    "restitution": 1,
    "progress": 26
  },
  "fields": [
    {
      "key": "m1",
      "label": "左车质量",
      "min": 0.35,
      "max": 0.85,
      "step": 0.05,
      "unit": "kg"
    },
    {
      "key": "m2",
      "label": "右车质量",
      "min": 0.35,
      "max": 0.85,
      "step": 0.05,
      "unit": "kg"
    },
    {
      "key": "u1",
      "label": "左车初速度",
      "min": 0.35,
      "max": 1.05,
      "step": 0.05,
      "unit": "m/s"
    },
    {
      "key": "u2",
      "label": "右车初速度",
      "min": -0.45,
      "max": 0.2,
      "step": 0.05,
      "unit": "m/s"
    },
    {
      "key": "restitution",
      "label": "恢复系数 e",
      "min": 0,
      "max": 1,
      "step": 0.1,
      "unit": ""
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
      "label": "弹性碰撞",
      "values": {
        "restitution": 1,
        "progress": 68
      }
    },
    {
      "label": "部分非弹性",
      "values": {
        "restitution": 0.5,
        "progress": 68
      }
    },
    {
      "label": "粘连碰撞",
      "values": {
        "restitution": 0,
        "progress": 68
      }
    }
  ],
  "headers": [
    "左车质量/kg",
    "右车质量/kg",
    "恢复系数",
    "阶段",
    "左车速度/(m/s)",
    "右车速度/(m/s)",
    "系统动量/(kg·m/s)",
    "碰撞动能损失/J"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "DynamicsCart",
    "TiltedRamp",
    "SupportBracket",
    "LabBench",
    "PhysicsLabBench",
    "InstrumentSignPlate",
    "ActionButton",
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
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L20208"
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
