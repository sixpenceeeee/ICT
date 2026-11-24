import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "inclined-plane",
  "sceneId": "inclined-plane",
  "title": "测量斜面的机械效率",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "简单机械与机械能",
  "access": "guest",
  "summary": "",
  "model": "斜面 · 有用功与额外功",
  "goal": "沿斜面匀速上拉物体，比较重力势能增加、摩擦耗能与输入功",
  "camera": [
    3.5,
    3.9,
    8.8
  ],
  "target": [
    -0.3,
    1.8,
    0
  ],
  "defaults": {
    "mass": 600,
    "angle": 30,
    "coefficient": 0.2,
    "distance": 30
  },
  "fields": [
    {
      "key": "mass",
      "label": "物体质量",
      "min": 200,
      "max": 1500,
      "step": 50,
      "unit": "g"
    },
    {
      "key": "angle",
      "label": "斜面倾角",
      "min": 15,
      "max": 45,
      "step": 1,
      "unit": "°"
    },
    {
      "key": "coefficient",
      "label": "滑动摩擦因数",
      "min": 0,
      "max": 0.4,
      "step": 0.05,
      "unit": ""
    },
    {
      "key": "distance",
      "label": "沿斜面移动距离",
      "min": 0,
      "max": 50,
      "step": 1,
      "unit": "cm"
    }
  ],
  "presets": [
    {
      "label": "有摩擦斜面",
      "values": {
        "mass": 600,
        "angle": 30,
        "coefficient": 0.2,
        "distance": 30
      }
    },
    {
      "label": "无摩擦对照",
      "values": {
        "mass": 600,
        "angle": 30,
        "coefficient": 0,
        "distance": 30
      }
    },
    {
      "label": "斜面更陡",
      "values": {
        "mass": 600,
        "angle": 45,
        "coefficient": 0.2,
        "distance": 30
      }
    },
    {
      "label": "起点",
      "values": {
        "distance": 0
      }
    }
  ],
  "headers": [
    "质量/g",
    "倾角/°",
    "摩擦因数",
    "沿斜面距离/cm",
    "竖直升高/cm",
    "拉力/N",
    "有用功/J",
    "额外功/J",
    "总功/J",
    "机械效率"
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
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L44520"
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
