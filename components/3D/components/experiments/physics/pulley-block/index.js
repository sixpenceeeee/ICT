import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "pulley-block",
  "sceneId": "pulley-block",
  "title": "滑轮组的绕绳方式与承重段数",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "简单机械与机械能",
  "access": "guest",
  "summary": "",
  "model": "滑轮组 · 固定绳端与承重段数",
  "goal": "改变固定绳端的位置，比较两段和三段承重时的拉力、拉绳方向与位移",
  "camera": [
    3.6,
    4.6,
    10.7
  ],
  "target": [
    -0.25,
    2.35,
    0
  ],
  "defaults": {
    "mass": 600,
    "strands": 0,
    "height": 10
  },
  "fields": [
    {
      "key": "mass",
      "label": "被提升物体质量",
      "min": 200,
      "max": 1200,
      "step": 100,
      "unit": "g"
    },
    {
      "key": "strands",
      "label": "穿绳方式",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 0,
          "label": "2段承重 · 固定端在上架"
        },
        {
          "value": 1,
          "label": "3段承重 · 固定端在随动架"
        }
      ]
    },
    {
      "key": "height",
      "label": "物体提升高度",
      "min": 0,
      "max": 25,
      "step": 1,
      "unit": "cm"
    }
  ],
  "presets": [
    {
      "label": "两段承重",
      "values": {
        "mass": 600,
        "strands": 0,
        "height": 10
      }
    },
    {
      "label": "三段承重",
      "values": {
        "mass": 600,
        "strands": 1,
        "height": 10
      }
    },
    {
      "label": "同样重物升高",
      "values": {
        "mass": 600,
        "strands": 1,
        "height": 20
      }
    },
    {
      "label": "负载加倍",
      "values": {
        "mass": 1200,
        "strands": 1,
        "height": 10
      }
    }
  ],
  "headers": [
    "物体质量/g",
    "穿绳方式",
    "承重绳段数",
    "提升高度/cm",
    "自由端拉力/N",
    "自由端位移/cm",
    "输入功/J",
    "有用功/J"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "SpringDynamometer",
    "ScaleRuler",
    "BrassWeight",
    "Pulley",
    "RetortStand",
    "LabBench",
    "LabelBadge",
    "ActionButton",
    "LineArrow2D",
    "MetalBlock",
    "BoxBlock",
    "CylinderRod",
    "Polyline3D",
    "PulleyYokeFrame"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L42105"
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
