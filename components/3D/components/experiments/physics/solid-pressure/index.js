import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "solid-pressure",
  "sceneId": "solid-pressure",
  "title": "压力和受力面积对海绵形变的影响",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "压强与浮力",
  "access": "guest",
  "summary": "",
  "model": "压力作用效果 · 接触面与载荷",
  "goal": "保持一个条件不变，比较压力和接触面积对海绵形变的影响",
  "camera": [
    3.5,
    4,
    8.8
  ],
  "target": [
    -0.35,
    1.8,
    0
  ],
  "defaults": {
    "mass": 2,
    "face": 2
  },
  "fields": [
    {
      "key": "mass",
      "label": "物块与配重总质量",
      "min": 2,
      "max": 6,
      "step": 1,
      "unit": "kg"
    },
    {
      "key": "face",
      "label": "接触面",
      "min": 0,
      "max": 2,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 0,
          "label": "5 × 10 cm"
        },
        {
          "value": 1,
          "label": "20 × 5 cm"
        },
        {
          "value": 2,
          "label": "20 × 10 cm"
        }
      ]
    }
  ],
  "presets": [
    {
      "label": "大面积 2 kg",
      "values": {
        "mass": 2,
        "face": 2
      }
    },
    {
      "label": "小面积 2 kg",
      "values": {
        "mass": 2,
        "face": 0
      }
    },
    {
      "label": "大面积 6 kg",
      "values": {
        "mass": 6,
        "face": 2
      }
    }
  ],
  "headers": [
    "总质量/kg",
    "面积/cm²",
    "压力/N",
    "平均压强/Pa"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "LabBench",
    "LabelBadge",
    "ActionButton",
    "LineArrow2D",
    "MetalBlock",
    "BoxBlock",
    "CylinderRod",
    "Polyline3D",
    "DeformablePressureSponge"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L46065"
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
