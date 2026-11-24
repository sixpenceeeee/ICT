import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "geo-contours",
  "sceneId": "geo-contours",
  "title": "等高线地形与剖面",
  "subject": "geography",
  "subjectZh": "地理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "地理工具",
  "access": "guest",
  "summary": "",
  "model": "地形沙盘 · 等高线与剖面联动",
  "goal": "把地形、等高线图和剖面图对应起来，辨认山顶、鞍部与坡度变化。",
  "camera": [
    3.6,
    6.02,
    10.75
  ],
  "target": [
    0,
    0.77,
    0
  ],
  "defaults": {
    "level": 530,
    "transect": 0
  },
  "fields": [
    {
      "key": "level",
      "label": "切片海拔",
      "min": 150,
      "max": 850,
      "step": 10,
      "unit": "m"
    },
    {
      "key": "transect",
      "label": "剖面位置",
      "min": -90,
      "max": 90,
      "step": 2,
      "unit": "%"
    }
  ],
  "presets": [
    {
      "label": "山麓切片",
      "values": {
        "level": 260
      }
    },
    {
      "label": "鞍部附近",
      "values": {
        "level": 540,
        "transect": -18
      }
    },
    {
      "label": "切过山峰",
      "values": {
        "level": 760,
        "transect": -20
      }
    }
  ],
  "headers": [
    "切片海拔/m",
    "剖面位置/%",
    "剖面最高点/m"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "LabelBadge",
    "Polyline3D",
    "TerrainBlock",
    "ContourTopographyModel"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L13600"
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
