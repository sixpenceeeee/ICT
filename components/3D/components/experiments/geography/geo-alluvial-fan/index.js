import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "geo-alluvial-fan",
  "sceneId": "geo-alluvial-fan",
  "title": "冲积扇形成",
  "subject": "geography",
  "subjectZh": "地理",
  "stage": "high",
  "stageZh": "高中",
  "topic": "地貌过程",
  "access": "guest",
  "summary": "",
  "model": "山前地貌沙盘 · 谷口、分流与沉积",
  "goal": "跟随水流从山谷进入开阔坡面，观察分流、沉积和由扇顶向扇缘的颗粒变化。",
  "camera": [
    3.12,
    6.66,
    11.01
  ],
  "target": [
    0,
    1.32,
    0
  ],
  "defaults": {
    "progress": 74,
    "supply": 1
  },
  "fields": [
    {
      "key": "progress",
      "label": "沉积进程",
      "min": 0,
      "max": 100,
      "step": 2,
      "unit": "%"
    },
    {
      "key": "supply",
      "label": "来沙量示意",
      "min": 0,
      "max": 2,
      "step": 1,
      "unit": "",
      "options": [
        {
          "label": "较低",
          "value": 0
        },
        {
          "label": "中等",
          "value": 1
        },
        {
          "label": "较高",
          "value": 2
        }
      ]
    }
  ],
  "presets": [
    {
      "label": "未形成扇面",
      "values": {
        "progress": 0
      }
    },
    {
      "label": "扇面展开",
      "values": {
        "progress": 94
      }
    },
    {
      "label": "较高来沙量",
      "values": {
        "supply": 2,
        "progress": 80
      }
    }
  ],
  "headers": [
    "沉积进程",
    "来沙量示意",
    "地貌状态"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "LabelBadge",
    "Polyline3D",
    "TerrainBlock",
    "LandformTerrainMesh",
    "AlluvialFanModel"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L17042"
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
