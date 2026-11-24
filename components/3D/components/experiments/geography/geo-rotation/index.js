import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "geo-rotation",
  "sceneId": "geo-rotation",
  "title": "地球自转与昼夜交替",
  "subject": "geography",
  "subjectZh": "地理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "地球的运动",
  "access": "guest",
  "summary": "",
  "model": "轨道观测站 · 日照与地方太阳时",
  "goal": "观察同一时刻不同经度的光照与地方太阳时，追踪昼夜交替。",
  "camera": [
    0.72,
    4.5,
    9.5
  ],
  "target": [
    0.08,
    2.74,
    0
  ],
  "defaults": {
    "utc": 8.5,
    "city": 0
  },
  "fields": [
    {
      "key": "utc",
      "label": "基准太阳时",
      "min": 0,
      "max": 24,
      "step": 0.25,
      "unit": "h"
    },
    {
      "key": "city",
      "label": "观察城市",
      "min": 0,
      "max": 3,
      "step": 1,
      "unit": "",
      "options": [
        {
          "label": "北京",
          "value": 0
        },
        {
          "label": "伦敦",
          "value": 1
        },
        {
          "label": "纽约",
          "value": 2
        },
        {
          "label": "悉尼",
          "value": 3
        }
      ]
    }
  ],
  "presets": [
    {
      "label": "北京接近正午",
      "values": {
        "utc": 4.25,
        "city": 0
      }
    },
    {
      "label": "北京接近日落",
      "values": {
        "utc": 10.25,
        "city": 0
      }
    },
    {
      "label": "纽约接近正午",
      "values": {
        "utc": 17,
        "city": 2
      }
    }
  ],
  "headers": [
    "基准太阳时",
    "城市",
    "地方太阳时",
    "昼夜",
    "太阳高度/°"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "LabelBadge",
    "ArrowVector",
    "EarthGlobe",
    "GraticuleGlobe"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L13647"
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
