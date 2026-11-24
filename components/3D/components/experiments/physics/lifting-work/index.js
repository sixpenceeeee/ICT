import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "lifting-work",
  "sceneId": "lifting-work",
  "title": "测量提升物体所做的功",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "简单机械与机械能",
  "access": "guest",
  "summary": "",
  "model": "提升物体 · 恒力做功",
  "goal": "竖直匀速提升物体，测出拉力与位移，比较做功随质量和高度的变化",
  "camera": [
    3.8,
    4.5,
    9.5
  ],
  "target": [
    -0.35,
    2.1,
    0
  ],
  "defaults": {
    "mass": 500,
    "height": 30
  },
  "fields": [
    {
      "key": "mass",
      "label": "物体质量",
      "min": 100,
      "max": 2000,
      "step": 50,
      "unit": "g"
    },
    {
      "key": "height",
      "label": "竖直提升高度",
      "min": 0,
      "max": 60,
      "step": 1,
      "unit": "cm"
    }
  ],
  "presets": [
    {
      "label": "500 g 提升30 cm",
      "values": {
        "mass": 500,
        "height": 30
      }
    },
    {
      "label": "质量加倍",
      "values": {
        "mass": 1000,
        "height": 30
      }
    },
    {
      "label": "高度加倍",
      "values": {
        "mass": 500,
        "height": 60
      }
    },
    {
      "label": "零位移",
      "values": {
        "mass": 500,
        "height": 0
      }
    }
  ],
  "headers": [
    "物体质量/g",
    "提升高度/cm",
    "拉力/N",
    "拉力做功/J",
    "重力做功/J"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "SpringDynamometer",
    "ScaleRuler",
    "BrassWeight",
    "RetortStand",
    "LabBench",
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
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L44647"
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
