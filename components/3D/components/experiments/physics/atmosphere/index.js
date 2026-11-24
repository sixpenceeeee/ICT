import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "atmosphere",
  "sceneId": "atmosphere",
  "title": "大气压的测量",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "压强与浮力",
  "access": "guest",
  "summary": "",
  "model": "大气压 · 托里拆利实验",
  "goal": "读取水银柱的竖直高度，比较气压改变与玻璃管倾斜的影响",
  "camera": [
    3.8,
    3.8,
    9
  ],
  "target": [
    -0.25,
    2.1,
    0
  ],
  "defaults": {
    "pressure": 101.325,
    "angle": 0
  },
  "fields": [
    {
      "key": "pressure",
      "label": "大气压",
      "min": 60,
      "max": 110,
      "step": 0.005,
      "unit": "kPa"
    },
    {
      "key": "angle",
      "label": "玻璃管倾角",
      "min": 0,
      "max": 25,
      "step": 1,
      "unit": "°"
    }
  ],
  "presets": [
    {
      "label": "标准大气压",
      "values": {
        "pressure": 101.325,
        "angle": 0
      }
    },
    {
      "label": "较低气压",
      "values": {
        "pressure": 80,
        "angle": 0
      }
    },
    {
      "label": "同压倾斜",
      "values": {
        "pressure": 101.325,
        "angle": 20
      }
    },
    {
      "label": "较高气压",
      "values": {
        "pressure": 105,
        "angle": 0
      }
    }
  ],
  "headers": [
    "大气压/kPa",
    "玻璃管倾角/°",
    "竖直高度/cm",
    "两液面间沿管长度/cm",
    "ρgh/kPa"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "ScaleRuler",
    "BarometerTube",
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
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L44002"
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
