import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "magnet",
  "sceneId": "magnet",
  "title": "用小磁针观察条形磁铁周围的磁场方向",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "电路与磁场",
  "access": "guest",
  "summary": "",
  "model": "条形磁铁 · 外部磁场方向",
  "goal": "移动指南针观察不同位置的磁场方向，交换磁极验证方向反转",
  "camera": [
    3.5,
    6.8,
    7
  ],
  "target": [
    -0.5,
    0.95,
    0
  ],
  "defaults": {
    "x": 1.5,
    "z": 1.2,
    "polarity": 0
  },
  "fields": [
    {
      "key": "x",
      "label": "指南针横向坐标",
      "min": -2.5,
      "max": 2.5,
      "step": 0.1,
      "unit": "示意单位"
    },
    {
      "key": "z",
      "label": "指南针前后坐标",
      "min": 0.65,
      "max": 1.8,
      "step": 0.05,
      "unit": "示意单位"
    },
    {
      "key": "polarity",
      "label": "磁铁方向",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "label": "左 N 右 S",
          "value": 0
        },
        {
          "label": "左 S 右 N",
          "value": 1
        }
      ]
    }
  ],
  "presets": [
    {
      "label": "N 极外侧",
      "values": {
        "x": -1.8,
        "z": 0.65,
        "polarity": 0
      }
    },
    {
      "label": "磁铁侧面",
      "values": {
        "x": 0,
        "z": 1.2,
        "polarity": 0
      }
    },
    {
      "label": "S 极外侧",
      "values": {
        "x": 1.8,
        "z": 0.65,
        "polarity": 0
      }
    }
  ],
  "headers": [
    "指南针横向坐标/示意单位",
    "指南针前后坐标/示意单位",
    "磁铁方向",
    "N 极角度/°"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "BarMagnet",
    "MagneticCompass",
    "LabBench",
    "LabelBadge",
    "ActionButton",
    "MetalBlock",
    "CylinderRod",
    "Polyline3D"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L48101"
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
