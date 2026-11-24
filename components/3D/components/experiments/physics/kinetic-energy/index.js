import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "kinetic-energy",
  "sceneId": "kinetic-energy",
  "title": "研究物体的动能跟哪些因素有关",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "简单机械与机械能",
  "access": "guest",
  "summary": "",
  "model": "动能 · 碰撞与做功",
  "goal": "比较小车质量、碰撞前速度对木块推移距离的影响",
  "camera": [
    3.2,
    4.2,
    10
  ],
  "target": [
    -0.4,
    1.35,
    0
  ],
  "defaults": {
    "mass": 200,
    "speed": 1
  },
  "fields": [
    {
      "key": "mass",
      "label": "小车总质量",
      "min": 100,
      "max": 300,
      "step": 50,
      "unit": "g"
    },
    {
      "key": "speed",
      "label": "碰撞前速度",
      "min": 0.5,
      "max": 1.5,
      "step": 0.1,
      "unit": "m/s"
    }
  ],
  "presets": [
    {
      "label": "基准",
      "values": {
        "mass": 150,
        "speed": 0.5
      }
    },
    {
      "label": "速度加倍",
      "values": {
        "mass": 150,
        "speed": 1
      }
    },
    {
      "label": "质量加倍",
      "values": {
        "mass": 300,
        "speed": 0.5
      }
    }
  ],
  "headers": [
    "小车质量/g",
    "初速度/(m/s)",
    "初动能/J",
    "碰后动能/J",
    "碰撞损失/J",
    "当前推移/cm",
    "停止推移/cm",
    "阶段"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "ScaleRuler",
    "BrassWeight",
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
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L46126"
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
