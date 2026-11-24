import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "geo-plates",
  "sceneId": "geo-plates",
  "title": "板块边界与火山、地震带",
  "subject": "geography",
  "subjectZh": "地理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "地球的表层",
  "access": "guest",
  "summary": "",
  "model": "地质剖面台 · 板块边界",
  "goal": "比较板块汇聚、张裂和转换运动，观察它们与典型地形和震源分布的关系。",
  "camera": [
    3.2,
    5.7,
    11.65
  ],
  "target": [
    0,
    1.36,
    0
  ],
  "defaults": {
    "mode": 0,
    "amount": 76,
    "quakes": 1
  },
  "fields": [
    {
      "key": "mode",
      "label": "板块边界",
      "min": 0,
      "max": 2,
      "step": 1,
      "unit": "",
      "options": [
        {
          "label": "汇聚 · 海洋板块俯冲",
          "value": 0
        },
        {
          "label": "张裂 · 洋中脊扩张",
          "value": 1
        },
        {
          "label": "转换 · 水平错动",
          "value": 2
        }
      ]
    },
    {
      "key": "amount",
      "label": "演示位移进度",
      "min": 0,
      "max": 100,
      "step": 2,
      "unit": "%"
    },
    {
      "key": "quakes",
      "label": "震源标记",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "label": "关闭",
          "value": 0
        },
        {
          "label": "显示",
          "value": 1
        }
      ]
    }
  ],
  "presets": [
    {
      "label": "汇聚 · 海洋板块俯冲",
      "values": {
        "mode": 0,
        "amount": 76
      }
    },
    {
      "label": "张裂 · 洋中脊扩张",
      "values": {
        "mode": 1,
        "amount": 76
      }
    },
    {
      "label": "转换 · 水平错动",
      "values": {
        "mode": 2,
        "amount": 76
      }
    }
  ],
  "headers": [
    "边界类型",
    "演示位移进度/%",
    "案例"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "LabelBadge",
    "ArrowVector",
    "TerrainBlock",
    "PlateTectonicsModel"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L13788"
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
