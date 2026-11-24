import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "action-reaction",
  "sceneId": "action-reaction",
  "title": "力的作用是相互的",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "质量、弹力与平衡",
  "access": "guest",
  "summary": "",
  "model": "相互作用力 · 两只测力计对拉",
  "goal": "比较相连测力计的读数与方向，区分相互作用力和平衡力",
  "camera": [
    3.6,
    3.1,
    8.2
  ],
  "target": [
    0.4,
    1.6,
    0
  ],
  "defaults": {
    "tension": 4,
    "rangeB": 10,
    "position": 0
  },
  "fields": [
    {
      "key": "tension",
      "label": "两端保持拉伸的张力",
      "min": 0,
      "max": 10,
      "step": 0.1,
      "unit": "N"
    },
    {
      "key": "rangeB",
      "label": "B 测力计量程",
      "min": 10,
      "max": 20,
      "step": 10,
      "unit": "N",
      "options": [
        {
          "value": 10,
          "label": "0–10 N"
        },
        {
          "value": 20,
          "label": "0–20 N"
        }
      ]
    },
    {
      "key": "position",
      "label": "共同连接位置",
      "min": -15,
      "max": 15,
      "step": 1,
      "unit": "cm"
    }
  ],
  "presets": [
    {
      "label": "两表4N",
      "values": {
        "tension": 4,
        "rangeB": 10,
        "position": 0
      }
    },
    {
      "label": "B量程增大",
      "values": {
        "tension": 4,
        "rangeB": 20,
        "position": 0
      }
    },
    {
      "label": "张力增至8N",
      "values": {
        "tension": 8,
        "rangeB": 20,
        "position": 0
      }
    },
    {
      "label": "位置改变、力不变",
      "values": {
        "tension": 4,
        "rangeB": 10,
        "position": 15
      }
    }
  ],
  "headers": [
    "张力/N",
    "B量程/N",
    "连接位置/cm",
    "A读数/N",
    "B读数/N",
    "A内端向右为正/N",
    "B内端向右为正/N"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "SpringDynamometer",
    "DynamometerHook",
    "ScaleRuler",
    "LabBench",
    "LabelBadge",
    "ActionButton",
    "LineArrow2D",
    "MetalBlock",
    "BoxBlock",
    "CylinderRod",
    "Polyline3D"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L37891"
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
