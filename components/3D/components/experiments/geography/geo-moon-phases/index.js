import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "geo-moon-phases",
  "sceneId": "geo-moon-phases",
  "title": "月相观测",
  "subject": "geography",
  "subjectZh": "地理",
  "stage": "high",
  "stageZh": "高中",
  "topic": "地球的宇宙环境",
  "access": "guest",
  "summary": "",
  "model": "日地月观测舱 · 轨道与地球视角",
  "goal": "跟踪月球沿轨道移动，同时观察太阳照明、地球视线和地球所见的月相。",
  "camera": [
    0.28,
    9.02,
    11.32
  ],
  "target": [
    0.02,
    2.07,
    0
  ],
  "defaults": {
    "angle": 136
  },
  "fields": [
    {
      "key": "angle",
      "label": "月球轨道位置",
      "min": 0,
      "max": 360,
      "step": 2,
      "unit": "°"
    }
  ],
  "presets": [
    {
      "label": "新月",
      "values": {
        "angle": 0
      }
    },
    {
      "label": "上弦月",
      "values": {
        "angle": 90
      }
    },
    {
      "label": "满月",
      "values": {
        "angle": 180
      }
    },
    {
      "label": "下弦月",
      "values": {
        "angle": 270
      }
    }
  ],
  "headers": [
    "轨道位置",
    "月相类别",
    "可见亮面"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "LabelBadge",
    "ArrowVector",
    "Polyline3D",
    "SunSphere",
    "MoonSphere"
  ],
  "assets": [
    "public/geography/moon-nearside.jpg"
  ],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L17280"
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
