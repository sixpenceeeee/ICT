import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "rolling-friction",
  "sceneId": "rolling-friction",
  "title": "滑动摩擦力与滚动摩擦力的比较",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "运动与摩擦",
  "access": "guest",
  "summary": "",
  "model": "锁轮滑动与自由滚动 · 同负载同程",
  "goal": "比较相同总质量下锁轮滑行和自由滚动所需的稳态牵引力与功",
  "camera": [
    4.3,
    4.7,
    11
  ],
  "target": [
    0.3,
    1.25,
    0
  ],
  "defaults": {
    "mass": 1000,
    "mu": 0.3,
    "crr": 0.02,
    "distance": 20
  },
  "fields": [
    {
      "key": "mass",
      "label": "每辆车含配重总质量",
      "min": 500,
      "max": 1500,
      "step": 100,
      "unit": "g"
    },
    {
      "key": "mu",
      "label": "锁轮滑动 μk（给定）",
      "min": 0.15,
      "max": 0.6,
      "step": 0.01,
      "unit": ""
    },
    {
      "key": "crr",
      "label": "滚阻系数 Crr（给定）",
      "min": 0.005,
      "max": 0.05,
      "step": 0.001,
      "unit": ""
    },
    {
      "key": "distance",
      "label": "共同前进行程",
      "min": 0,
      "max": 40,
      "step": 1,
      "unit": "cm"
    }
  ],
  "presets": [
    {
      "label": "同质量同程",
      "values": {
        "mass": 1000,
        "mu": 0.3,
        "crr": 0.02,
        "distance": 20
      }
    },
    {
      "label": "质量减少一半",
      "values": {
        "mass": 500,
        "mu": 0.3,
        "crr": 0.02,
        "distance": 20
      }
    },
    {
      "label": "增加滚动阻力",
      "values": {
        "mass": 1000,
        "mu": 0.3,
        "crr": 0.05,
        "distance": 20
      }
    },
    {
      "label": "相同行程加倍",
      "values": {
        "mass": 1000,
        "mu": 0.3,
        "crr": 0.02,
        "distance": 40
      }
    }
  ],
  "headers": [
    "每车质量/g",
    "滑动μk",
    "滚阻Crr",
    "行程/cm",
    "滑动牵引/N",
    "滚动牵引/N",
    "滑动耗散/J",
    "滚动耗散/J",
    "自由轮转角/rad"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "SpringDynamometer",
    "DynamometerHook",
    "ScaleRuler",
    "MetricRailScale",
    "BrassWeight",
    "StackedWeight",
    "LabBench",
    "BenchPad",
    "LabelBadge",
    "ActionButton",
    "MetalBlock",
    "BoxBlock",
    "CylinderRod",
    "Polyline3D"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L37826"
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
