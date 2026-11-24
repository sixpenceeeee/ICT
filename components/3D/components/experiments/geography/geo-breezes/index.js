import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "geo-breezes",
  "sceneId": "geo-breezes",
  "title": "热力环流与海陆风",
  "subject": "geography",
  "subjectZh": "地理",
  "stage": "high",
  "stageZh": "高中",
  "topic": "大气运动",
  "access": "guest",
  "summary": "",
  "model": "滨海剖面台 · 近地面风与高空回流",
  "goal": "改变时刻，比较海陆相对冷热、近地面风向以及上升气流所在的一侧。",
  "camera": [
    2.12,
    5.5,
    11.65
  ],
  "target": [
    0.04,
    1.39,
    0
  ],
  "defaults": {
    "hour": 15
  },
  "fields": [
    {
      "key": "hour",
      "label": "当地示意时刻",
      "min": 0,
      "max": 24,
      "step": 1,
      "unit": "h"
    }
  ],
  "presets": [
    {
      "label": "午后海风",
      "values": {
        "hour": 15
      }
    },
    {
      "label": "温差较小",
      "values": {
        "hour": 21
      }
    },
    {
      "label": "夜间陆风",
      "values": {
        "hour": 2
      }
    }
  ],
  "headers": [
    "当地示意时刻",
    "近地面风",
    "主要上升区"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "LabelBadge",
    "ArrowVector",
    "Polyline3D",
    "WindFlowArrows",
    "CoastalWaterPlane",
    "TerrainBlock"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L15107"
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
