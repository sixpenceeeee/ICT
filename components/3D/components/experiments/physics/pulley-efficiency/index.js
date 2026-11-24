import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "pulley-efficiency",
  "sceneId": "pulley-efficiency",
  "title": "测量滑轮组的机械效率",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "简单机械与机械能",
  "access": "guest",
  "summary": "",
  "model": "滑轮组 · 两段绳承重",
  "goal": "计入动滑轮重量和等效摩擦，测量两段绳承重滑轮组的机械效率",
  "camera": [
    3.8,
    4.5,
    9.6
  ],
  "target": [
    -0.35,
    2,
    0
  ],
  "defaults": {
    "mass": 500,
    "pulleyMass": 150,
    "loss": 0.2,
    "height": 20
  },
  "fields": [
    {
      "key": "mass",
      "label": "被提升物体质量",
      "min": 200,
      "max": 1500,
      "step": 50,
      "unit": "g"
    },
    {
      "key": "pulleyMass",
      "label": "动滑轮组件质量",
      "min": 50,
      "max": 300,
      "step": 10,
      "unit": "g"
    },
    {
      "key": "loss",
      "label": "自由端等效摩擦拉力",
      "min": 0,
      "max": 1,
      "step": 0.05,
      "unit": "N"
    },
    {
      "key": "height",
      "label": "物体提升高度",
      "min": 0,
      "max": 40,
      "step": 1,
      "unit": "cm"
    }
  ],
  "presets": [
    {
      "label": "标准滑轮组",
      "values": {
        "mass": 500,
        "pulleyMass": 150,
        "loss": 0.2,
        "height": 20
      }
    },
    {
      "label": "增加负载",
      "values": {
        "mass": 1000,
        "pulleyMass": 150,
        "loss": 0.2,
        "height": 20
      }
    },
    {
      "label": "忽略轴摩擦",
      "values": {
        "mass": 500,
        "pulleyMass": 150,
        "loss": 0,
        "height": 20
      }
    },
    {
      "label": "较轻动滑轮",
      "values": {
        "mass": 500,
        "pulleyMass": 50,
        "loss": 0.2,
        "height": 20
      }
    }
  ],
  "headers": [
    "物体质量/g",
    "动滑轮质量/g",
    "等效摩擦/N",
    "提升高度/cm",
    "自由端距离/cm",
    "拉力/N",
    "有用功/J",
    "动滑轮重力功/J",
    "摩擦耗能/J",
    "总功/J",
    "机械效率"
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
    "Polyline3D"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L44582"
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
