import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "friction-measure",
  "sceneId": "friction-measure",
  "title": "测量滑动摩擦力",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "运动与摩擦",
  "access": "guest",
  "summary": "",
  "model": "滑动摩擦力 · 水平匀速牵引",
  "goal": "保持水平匀速牵引，由二力平衡读出木盒受到的滑动摩擦力",
  "camera": [
    4.4,
    3.9,
    10.2
  ],
  "target": [
    0.3,
    1.3,
    0
  ],
  "defaults": {
    "mass": 500,
    "mu": 0.3,
    "distance": 20
  },
  "fields": [
    {
      "key": "mass",
      "label": "木盒与配重总质量",
      "min": 200,
      "max": 1000,
      "step": 100,
      "unit": "g"
    },
    {
      "key": "mu",
      "label": "滑动摩擦系数（给定）",
      "min": 0.15,
      "max": 0.5,
      "step": 0.01,
      "unit": ""
    },
    {
      "key": "distance",
      "label": "向右牵引取样行程",
      "min": 0,
      "max": 40,
      "step": 1,
      "unit": "cm"
    }
  ],
  "presets": [
    {
      "label": "基准牵引",
      "values": {
        "mass": 500,
        "mu": 0.3,
        "distance": 20
      }
    },
    {
      "label": "总质量加倍",
      "values": {
        "mass": 1000,
        "mu": 0.3,
        "distance": 20
      }
    },
    {
      "label": "较小摩擦系数",
      "values": {
        "mass": 500,
        "mu": 0.15,
        "distance": 20
      }
    },
    {
      "label": "行程加倍",
      "values": {
        "mass": 500,
        "mu": 0.3,
        "distance": 40
      }
    }
  ],
  "headers": [
    "总质量/g",
    "μk",
    "行程/cm",
    "法向力/N",
    "牵引力/N",
    "摩擦力大小/N",
    "耗散/J"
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
    "LineArrow2D",
    "MetalBlock",
    "BoxBlock",
    "CylinderRod",
    "Polyline3D"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L37636"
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
