import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "high-phys-energy",
  "sceneId": "high-phys-energy",
  "title": "验证机械能守恒定律",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "high",
  "stageZh": "高中",
  "topic": "机械能",
  "access": "guest",
  "summary": "",
  "model": "自由落体塔 · 速度取样与动能、势能对照",
  "goal": "以钢球触垫前的球心位置为零点，比较同一时刻的势能、动能与机械能。",
  "camera": [
    1.05,
    4.25,
    8.45
  ],
  "target": [
    -0.18,
    2.05,
    0
  ],
  "defaults": {
    "height": 1.15,
    "mass": 0.25,
    "progress": 56
  },
  "fields": [
    {
      "key": "height",
      "label": "球心释放高度",
      "min": 0.35,
      "max": 1.3,
      "step": 0.05,
      "unit": "m"
    },
    {
      "key": "mass",
      "label": "钢球质量",
      "min": 0.1,
      "max": 0.4,
      "step": 0.05,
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
      "label": "释放瞬间",
      "values": {
        "progress": 0
      }
    },
    {
      "label": "动势能接近各半",
      "values": {
        "progress": 70
      }
    },
    {
      "label": "触垫前",
      "values": {
        "progress": 100
      }
    }
  ],
  "headers": [
    "球质量/kg",
    "释放高度/m",
    "时刻/s",
    "球心高度/m",
    "速度/(m/s)",
    "势能/J",
    "动能/J",
    "机械能/J"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "ScaleRuler",
    "LabBench",
    "PhysicsLabBench",
    "InstrumentSignPlate",
    "DraggableHandle",
    "OverlayPlot",
    "MetalBlock",
    "MachinedBlock",
    "CylinderRod",
    "MetalCylinder",
    "MetalSphere",
    "Polyline3D"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L20072"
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
