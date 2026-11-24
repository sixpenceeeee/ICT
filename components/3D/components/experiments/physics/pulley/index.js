import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "pulley",
  "sceneId": "pulley",
  "title": "研究定滑轮和动滑轮的特点",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "简单机械与机械能",
  "access": "guest",
  "summary": "",
  "model": "定滑轮与动滑轮 · 功的比较",
  "goal": "拉动同样长度的绳，比较两种滑轮的拉力和提升高度",
  "camera": [
    4,
    4,
    9.7
  ],
  "target": [
    -0.35,
    1.9,
    0
  ],
  "defaults": {
    "mass": 500,
    "distance": 20,
    "mode": 0
  },
  "fields": [
    {
      "key": "mass",
      "label": "物体质量",
      "min": 100,
      "max": 1000,
      "step": 50,
      "unit": "g"
    },
    {
      "key": "distance",
      "label": "自由端移动距离",
      "min": 0,
      "max": 70,
      "step": 1,
      "unit": "cm"
    },
    {
      "key": "mode",
      "label": "记录对象",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "label": "定滑轮",
          "value": 0
        },
        {
          "label": "动滑轮",
          "value": 1
        }
      ]
    }
  ],
  "presets": [
    {
      "label": "定滑轮",
      "values": {
        "mass": 500,
        "distance": 40,
        "mode": 0
      }
    },
    {
      "label": "动滑轮",
      "values": {
        "mass": 500,
        "distance": 40,
        "mode": 1
      }
    },
    {
      "label": "加重物体",
      "values": {
        "mass": 1000,
        "distance": 40,
        "mode": 1
      }
    }
  ],
  "headers": [
    "物体质量/g",
    "自由端移动距离/cm",
    "记录对象",
    "拉力/N",
    "提升高度/cm",
    "输入功/J"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "BrassWeight",
    "RetortStand",
    "LabBench",
    "LabelBadge",
    "ActionButton",
    "LineArrow2D",
    "MetalBlock",
    "CylinderRod",
    "Polyline3D"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L48330"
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
