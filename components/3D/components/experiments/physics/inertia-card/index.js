import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "inertia-card",
  "sceneId": "inertia-card",
  "title": "抽卡片观察硬币的惯性",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "运动与摩擦",
  "access": "guest",
  "summary": "",
  "model": "硬币抽卡 · 摩擦冲量与失去支撑",
  "goal": "比较快抽和慢抽卡片，理解硬币横向运动与下落的不同原因",
  "camera": [
    4.5,
    4.3,
    8.1
  ],
  "target": [
    0.3,
    1.7,
    0
  ],
  "defaults": {
    "speed": 1.5,
    "coefficient": 0.2,
    "mass": 10,
    "height": 12
  },
  "fields": [
    {
      "key": "speed",
      "label": "抽卡速度",
      "min": 0.2,
      "max": 2,
      "step": 0.1,
      "unit": "",
      "options": [
        {
          "value": 0.2,
          "label": "慢抽 0.2 m/s"
        },
        {
          "value": 1.5,
          "label": "快抽 1.5 m/s"
        },
        {
          "value": 2,
          "label": "快抽 2.0 m/s"
        }
      ]
    },
    {
      "key": "coefficient",
      "label": "币与卡摩擦因数",
      "min": 0.1,
      "max": 0.3,
      "step": 0.05,
      "unit": ""
    },
    {
      "key": "mass",
      "label": "硬币质量",
      "min": 5,
      "max": 20,
      "step": 5,
      "unit": "g"
    },
    {
      "key": "height",
      "label": "杯内沿高度",
      "min": 10,
      "max": 16,
      "step": 1,
      "unit": "cm"
    }
  ],
  "presets": [
    {
      "label": "快速抽卡",
      "values": {
        "speed": 1.5,
        "coefficient": 0.2,
        "mass": 10,
        "height": 12
      }
    },
    {
      "label": "慢速抽卡",
      "values": {
        "speed": 0.2,
        "coefficient": 0.2,
        "mass": 10,
        "height": 12
      }
    },
    {
      "label": "更快抽卡",
      "values": {
        "speed": 2,
        "coefficient": 0.2,
        "mass": 10,
        "height": 12
      }
    },
    {
      "label": "增大摩擦",
      "values": {
        "speed": 1.5,
        "coefficient": 0.3,
        "mass": 10,
        "height": 12
      }
    }
  ],
  "headers": [
    "抽卡速度/m·s⁻¹",
    "摩擦因数",
    "硬币质量/g",
    "杯沿高度/cm",
    "仿真时刻/s",
    "卡片位移/cm",
    "币横向位移/cm",
    "币心高度/cm",
    "币横向速度/m·s⁻¹",
    "卡片速度/m·s⁻¹",
    "阶段"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "ScaleRuler",
    "LabBench",
    "LabelBadge",
    "ActionButton",
    "LineArrow2D",
    "MetalBlock",
    "CylinderRod",
    "Polyline3D"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L36435"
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
