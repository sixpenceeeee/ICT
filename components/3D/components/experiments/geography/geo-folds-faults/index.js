import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "geo-folds-faults",
  "sceneId": "geo-folds-faults",
  "title": "褶皱与断层",
  "subject": "geography",
  "subjectZh": "地理",
  "stage": "high",
  "stageZh": "高中",
  "topic": "地质构造",
  "access": "guest",
  "summary": "",
  "model": "构造地质剖面台 · 岩层与断层面",
  "goal": "追踪同一岩层，区分褶皱的连续变形和断层两盘的相对错动。",
  "camera": [
    3.15,
    5.85,
    11.2
  ],
  "target": [
    0.03,
    1.31,
    0
  ],
  "defaults": {
    "mode": 0,
    "amount": 72
  },
  "fields": [
    {
      "key": "mode",
      "label": "构造类型",
      "min": 0,
      "max": 3,
      "step": 1,
      "unit": "",
      "options": [
        {
          "label": "褶皱",
          "value": 0
        },
        {
          "label": "正断层",
          "value": 1
        },
        {
          "label": "逆断层",
          "value": 2
        },
        {
          "label": "走滑断层",
          "value": 3
        }
      ]
    },
    {
      "key": "amount",
      "label": "变形进度",
      "min": 0,
      "max": 100,
      "step": 2,
      "unit": "%"
    }
  ],
  "presets": [
    {
      "label": "褶皱",
      "values": {
        "mode": 0,
        "amount": 82
      }
    },
    {
      "label": "正断层",
      "values": {
        "mode": 1,
        "amount": 82
      }
    },
    {
      "label": "逆断层",
      "values": {
        "mode": 2,
        "amount": 82
      }
    },
    {
      "label": "走滑断层",
      "values": {
        "mode": 3,
        "amount": 82
      }
    }
  ],
  "headers": [
    "构造",
    "变形进度",
    "形态或相对位移"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "LabelBadge",
    "ArrowVector",
    "Polyline3D",
    "TerrainBlock",
    "FoldsFaultsModel"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L15180"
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
