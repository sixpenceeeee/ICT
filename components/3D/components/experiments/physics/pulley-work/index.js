import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "pulley-work",
  "sceneId": "pulley-work",
  "title": "研究使用动滑轮是否省功",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "简单机械与机械能",
  "access": "guest",
  "summary": "",
  "model": "动滑轮是否省功 · 与直接提升对照",
  "goal": "提升同一负载到同一高度，核对牵引功，并逐项解释轮重和轴摩擦消耗的功",
  "camera": [
    4.1,
    4.6,
    13.1
  ],
  "target": [
    0.3,
    2.55,
    0
  ],
  "defaults": {
    "mass": 500,
    "pulleyMass": 0,
    "resistance": 0,
    "height": 20
  },
  "fields": [
    {
      "key": "mass",
      "label": "两组负载质量",
      "min": 200,
      "max": 1000,
      "step": 100,
      "unit": "g"
    },
    {
      "key": "pulleyMass",
      "label": "动轮与随动架质量",
      "min": 0,
      "max": 200,
      "step": 50,
      "unit": "g"
    },
    {
      "key": "resistance",
      "label": "轴摩擦等效绳差 ΔT",
      "min": 0,
      "max": 0.8,
      "step": 0.1,
      "unit": "N"
    },
    {
      "key": "height",
      "label": "共同提升高度",
      "min": 0,
      "max": 30,
      "step": 1,
      "unit": "cm"
    }
  ],
  "presets": [
    {
      "label": "理想轻轮",
      "values": {
        "mass": 500,
        "pulleyMass": 0,
        "resistance": 0,
        "height": 20
      }
    },
    {
      "label": "计入轮重",
      "values": {
        "mass": 500,
        "pulleyMass": 200,
        "resistance": 0,
        "height": 20
      }
    },
    {
      "label": "再计轴摩擦",
      "values": {
        "mass": 500,
        "pulleyMass": 200,
        "resistance": 0.6,
        "height": 20
      }
    },
    {
      "label": "提升到30cm",
      "values": {
        "mass": 500,
        "pulleyMass": 0,
        "resistance": 0,
        "height": 30
      }
    }
  ],
  "headers": [
    "负载/g",
    "轮架/g",
    "ΔT/N",
    "高度/cm",
    "自由端行程/cm",
    "固定段/N",
    "牵引/N",
    "直接功/J",
    "轮架势能/J",
    "轴摩擦功/J",
    "输入功/J"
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
    "MetalBlock",
    "BoxBlock",
    "CylinderRod",
    "Polyline3D"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L37960"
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
