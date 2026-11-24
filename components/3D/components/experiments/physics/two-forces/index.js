import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "two-forces",
  "sceneId": "two-forces",
  "title": "探究二力平衡的条件",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "质量、弹力与平衡",
  "access": "guest",
  "summary": "",
  "model": "二力平衡 · 水平受力分析",
  "goal": "比较两力大小与作用线，判断物体能否保持平衡",
  "camera": [
    3.1,
    5.5,
    8.8
  ],
  "target": [
    -0.5,
    1.35,
    0
  ],
  "defaults": {
    "left": 2,
    "right": 2,
    "separation": 0
  },
  "fields": [
    {
      "key": "left",
      "label": "左向拉力",
      "min": 1,
      "max": 5,
      "step": 0.1,
      "unit": "N"
    },
    {
      "key": "right",
      "label": "右向拉力",
      "min": 1,
      "max": 5,
      "step": 0.1,
      "unit": "N"
    },
    {
      "key": "separation",
      "label": "作用线间距",
      "min": 0,
      "max": 15,
      "step": 1,
      "unit": "cm"
    }
  ],
  "presets": [
    {
      "label": "等大反向共线",
      "values": {
        "left": 2,
        "right": 2,
        "separation": 0
      }
    },
    {
      "label": "大小不同",
      "values": {
        "left": 2,
        "right": 4,
        "separation": 0
      }
    },
    {
      "label": "等大但不共线",
      "values": {
        "left": 3,
        "right": 3,
        "separation": 15
      }
    }
  ],
  "headers": [
    "左向拉力/N",
    "右向拉力/N",
    "作用线间距/cm",
    "合力/N",
    "合力矩/Nm",
    "平衡"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "SpringDynamometer",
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
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L46012"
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
