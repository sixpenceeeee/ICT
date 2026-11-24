import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "geo-ocean",
  "sceneId": "geo-ocean",
  "title": "从大陆架到深海：海底地形",
  "subject": "geography",
  "subjectZh": "地理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "地球的表层",
  "access": "guest",
  "summary": "",
  "model": "海底地形舱 · 水深与纵剖面",
  "goal": "沿岸到深海测深，比较大陆架、大陆坡、深海盆地和海沟的起伏。",
  "camera": [
    3.2,
    6.55,
    11.75
  ],
  "target": [
    0,
    1.07,
    0
  ],
  "defaults": {
    "position": 39,
    "section": 10,
    "water": 1
  },
  "fields": [
    {
      "key": "position",
      "label": "从岸向海位置",
      "min": 0,
      "max": 100,
      "step": 1,
      "unit": "%"
    },
    {
      "key": "section",
      "label": "剖面位置",
      "min": -80,
      "max": 80,
      "step": 1,
      "unit": "%"
    },
    {
      "key": "water",
      "label": "海面参照",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "label": "隐藏",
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
      "label": "大陆架",
      "values": {
        "position": 24
      }
    },
    {
      "label": "大陆坡",
      "values": {
        "position": 45
      }
    },
    {
      "label": "深海盆地",
      "values": {
        "position": 72
      }
    },
    {
      "label": "海沟位置",
      "values": {
        "position": 94
      }
    }
  ],
  "headers": [
    "从岸向海位置/%",
    "剖面位置/%",
    "相对海面高程/m",
    "模型区域"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "LabelBadge",
    "Polyline3D",
    "TerrainBlock"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L13868"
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
