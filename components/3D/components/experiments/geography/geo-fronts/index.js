import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "geo-fronts",
  "sceneId": "geo-fronts",
  "title": "冷锋与暖锋",
  "subject": "geography",
  "subjectZh": "地理",
  "stage": "high",
  "stageZh": "高中",
  "topic": "天气系统",
  "access": "guest",
  "summary": "",
  "model": "天气剖面台 · 锋面与天气图",
  "goal": "对照同一锋面的侧视图与天气图，辨认气团推进、暖空气抬升和典型雨带的位置。",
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
    "mode": 0,
    "progress": 56,
    "moist": 1
  },
  "fields": [
    {
      "key": "mode",
      "label": "锋面类型",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "label": "冷锋",
          "value": 0
        },
        {
          "label": "暖锋",
          "value": 1
        }
      ]
    },
    {
      "key": "progress",
      "label": "锋面推进",
      "min": 0,
      "max": 100,
      "step": 2,
      "unit": "%"
    },
    {
      "key": "moist",
      "label": "暖气团水汽条件",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "label": "偏干示意",
          "value": 0
        },
        {
          "label": "水汽充足",
          "value": 1
        }
      ]
    }
  ],
  "presets": [
    {
      "label": "冷锋过境",
      "values": {
        "mode": 0,
        "progress": 76
      }
    },
    {
      "label": "暖锋将至",
      "values": {
        "mode": 1,
        "progress": 38
      }
    },
    {
      "label": "偏干条件",
      "values": {
        "moist": 0
      }
    }
  ],
  "headers": [
    "锋面",
    "推进",
    "水汽条件",
    "观测站状态",
    "雨带示意"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "LabelBadge",
    "ArrowVector",
    "Polyline3D",
    "TerrainBlock"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L15038"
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
