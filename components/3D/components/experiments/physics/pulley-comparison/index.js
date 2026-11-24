import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "pulley-comparison",
  "sceneId": "pulley-comparison",
  "title": "用定滑轮和动滑轮提升相同重物的对照",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "简单机械与机械能",
  "access": "guest",
  "summary": "",
  "model": "滑轮比较 · 同负载同提升高度",
  "goal": "让定滑轮和动滑轮提升相同负载到相同高度，比较拉力、自由端位移和功",
  "camera": [
    3.8,
    4.3,
    11.3
  ],
  "target": [
    -0.1,
    2.25,
    0
  ],
  "defaults": {
    "mass": 500,
    "height": 20
  },
  "fields": [
    {
      "key": "mass",
      "label": "每组负载质量",
      "min": 100,
      "max": 1000,
      "step": 50,
      "unit": "g"
    },
    {
      "key": "height",
      "label": "两组共同提升高度",
      "min": 0,
      "max": 30,
      "step": 1,
      "unit": "cm"
    }
  ],
  "presets": [
    {
      "label": "同高20cm",
      "values": {
        "mass": 500,
        "height": 20
      }
    },
    {
      "label": "提升到30cm",
      "values": {
        "mass": 500,
        "height": 30
      }
    },
    {
      "label": "负载加倍",
      "values": {
        "mass": 1000,
        "height": 20
      }
    },
    {
      "label": "零位移",
      "values": {
        "mass": 500,
        "height": 0
      }
    }
  ],
  "headers": [
    "负载/g",
    "共同提升高度/cm",
    "定滑轮拉力/N",
    "定自由端/cm",
    "动滑轮拉力/N",
    "动自由端/cm",
    "定输入功/J",
    "动输入功/J"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "SpringDynamometer",
    "ScaleRuler",
    "BrassWeight",
    "RetortStand",
    "LabBench",
    "LabelBadge",
    "ActionButton",
    "LineArrow2D",
    "MetalBlock",
    "BoxBlock",
    "CylinderRod",
    "Polyline3D",
    "PulleySheavePair"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L41459"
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
