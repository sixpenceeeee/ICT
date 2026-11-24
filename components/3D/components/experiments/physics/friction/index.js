import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "friction",
  "sceneId": "friction",
  "title": "探究滑动摩擦力大小与哪些因素有关",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "运动与摩擦",
  "access": "guest",
  "summary": "",
  "model": "滑动摩擦力 · 匀速取样",
  "goal": "分别改变压力与接触面，比较匀速拉动物体时的拉力",
  "camera": [
    2.7,
    4.2,
    11.3
  ],
  "target": [
    -0.1,
    1.3,
    0
  ],
  "defaults": {
    "mass": 600,
    "coefficient": 0.3,
    "distance": 20
  },
  "fields": [
    {
      "key": "mass",
      "label": "木块与砝码总质量",
      "min": 200,
      "max": 1200,
      "step": 200,
      "unit": "g"
    },
    {
      "key": "coefficient",
      "label": "滑动摩擦因数",
      "min": 0.1,
      "max": 0.6,
      "step": 0.05,
      "unit": ""
    },
    {
      "key": "distance",
      "label": "拉动距离",
      "min": 0,
      "max": 80,
      "step": 1,
      "unit": "cm"
    }
  ],
  "presets": [
    {
      "label": "光滑接触面",
      "values": {
        "mass": 600,
        "coefficient": 0.2,
        "distance": 20
      }
    },
    {
      "label": "粗糙接触面",
      "values": {
        "mass": 600,
        "coefficient": 0.5,
        "distance": 20
      }
    },
    {
      "label": "增大压力",
      "values": {
        "mass": 1200,
        "coefficient": 0.2,
        "distance": 20
      }
    }
  ],
  "headers": [
    "木块与砝码总质量/g",
    "滑动摩擦因数",
    "拉动距离/cm",
    "压力/N",
    "滑动摩擦力/N",
    "克服摩擦做功/J"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "SpringDynamometer",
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
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L48388"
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
