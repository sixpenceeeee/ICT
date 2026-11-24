import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "maxwell-wheel",
  "sceneId": "maxwell-wheel",
  "title": "滚摆",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "简单机械与机械能",
  "access": "guest",
  "summary": "",
  "model": "竖直导向双绳滚摆 · 平动与转动",
  "goal": "观察滚摆放绳下降、重新绕绳回升，比较势能、平动能和转动能",
  "camera": [
    4.1,
    4.1,
    10.2
  ],
  "target": [
    0.1,
    2.7,
    0
  ],
  "defaults": {
    "mass": 500,
    "radius": 8,
    "axle": 6,
    "drop": 35
  },
  "fields": [
    {
      "key": "mass",
      "label": "飞轮质量",
      "min": 300,
      "max": 900,
      "step": 100,
      "unit": "g"
    },
    {
      "key": "radius",
      "label": "飞轮半径 R",
      "min": 6,
      "max": 10,
      "step": 1,
      "unit": "cm"
    },
    {
      "key": "axle",
      "label": "绕线轴半径 r",
      "min": 4,
      "max": 8,
      "step": 1,
      "unit": "mm"
    },
    {
      "key": "drop",
      "label": "下降行程",
      "min": 20,
      "max": 45,
      "step": 5,
      "unit": "cm"
    }
  ],
  "presets": [
    {
      "label": "标准滚摆",
      "values": {
        "mass": 500,
        "radius": 8,
        "axle": 6,
        "drop": 35
      }
    },
    {
      "label": "较细绕线轴",
      "values": {
        "mass": 500,
        "radius": 8,
        "axle": 4,
        "drop": 35
      }
    },
    {
      "label": "较大飞轮",
      "values": {
        "mass": 500,
        "radius": 10,
        "axle": 6,
        "drop": 35
      }
    },
    {
      "label": "质量加大",
      "values": {
        "mass": 900,
        "radius": 8,
        "axle": 6,
        "drop": 35
      }
    }
  ],
  "headers": [
    "飞轮质量/g",
    "飞轮半径/cm",
    "轴半径/mm",
    "行程/cm",
    "仿真时刻/s",
    "下降距离/cm",
    "竖直向下速度/m·s⁻¹",
    "角速度/rad·s⁻¹",
    "势能/J",
    "平动能/J",
    "转动能/J",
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
    "Polyline3D",
    "MaxwellFlywheel"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L36316"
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
