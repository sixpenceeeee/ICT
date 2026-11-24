import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "geo-ocean-currents",
  "sceneId": "geo-ocean-currents",
  "title": "洋流成因",
  "subject": "geography",
  "subjectZh": "地理",
  "stage": "high",
  "stageZh": "高中",
  "topic": "海水运动",
  "access": "guest",
  "summary": "",
  "model": "海洋动力水槽 · 风驱表层与密度下沉",
  "goal": "分别施加风驱动与密度差，对比表层水流、下沉位置和深层流向。",
  "camera": [
    2.53,
    5.28,
    11.47
  ],
  "target": [
    0,
    1.35,
    0
  ],
  "defaults": {
    "mode": 1,
    "drive": 75
  },
  "fields": [
    {
      "key": "mode",
      "label": "驱动机制",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "label": "风驱动",
          "value": 0
        },
        {
          "label": "密度差驱动",
          "value": 1
        }
      ]
    },
    {
      "key": "drive",
      "label": "驱动方向与强度",
      "min": -100,
      "max": 100,
      "step": 5,
      "unit": "%"
    }
  ],
  "presets": [
    {
      "label": "静水对照",
      "values": {
        "drive": 0
      }
    },
    {
      "label": "向右吹风",
      "values": {
        "mode": 0,
        "drive": 80
      }
    },
    {
      "label": "左侧较密",
      "values": {
        "mode": 1,
        "drive": 85
      }
    },
    {
      "label": "右侧较密",
      "values": {
        "mode": 1,
        "drive": -85
      }
    }
  ],
  "headers": [
    "驱动机制",
    "方向与强度",
    "观察现象"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "LabelBadge",
    "ArrowVector",
    "Polyline3D",
    "WindFlowArrows",
    "TerrainBlock"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L17197"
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
