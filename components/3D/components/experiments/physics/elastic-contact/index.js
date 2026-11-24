import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "elastic-contact",
  "sceneId": "elastic-contact",
  "title": "小球与墙面、地面接触时的弹力",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "质量、弹力与平衡",
  "access": "guest",
  "summary": "",
  "model": "弹力 · 墙面与地面接触",
  "goal": "区分有间隙、刚好接触和受压接触，判断两个接触面上的弹力",
  "camera": [
    3.4,
    3.5,
    8.4
  ],
  "target": [
    -0.35,
    1.65,
    0
  ],
  "defaults": {
    "mass": 500,
    "offset": 0
  },
  "fields": [
    {
      "key": "mass",
      "label": "球的质量",
      "min": 100,
      "max": 1000,
      "step": 50,
      "unit": "g"
    },
    {
      "key": "offset",
      "label": "未变形球面到墙（负值为压缩）",
      "min": -10,
      "max": 20,
      "step": 1,
      "unit": "mm"
    }
  ],
  "presets": [
    {
      "label": "接触不挤压",
      "values": {
        "mass": 500,
        "offset": 0
      }
    },
    {
      "label": "离墙 20 mm",
      "values": {
        "mass": 500,
        "offset": 20
      }
    },
    {
      "label": "向墙压缩 6 mm",
      "values": {
        "mass": 500,
        "offset": -6
      }
    },
    {
      "label": "质量加倍",
      "values": {
        "mass": 1000,
        "offset": 0
      }
    }
  ],
  "headers": [
    "球的质量/g",
    "未变形球面到墙（负值为压缩）/mm",
    "墙面弹力/N",
    "地面弹力/N",
    "推杆力/N",
    "墙面等效压缩/mm",
    "地面等效压缩/mm"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "LabBench",
    "LabelBadge",
    "ActionButton",
    "MetalBlock",
    "CylinderRod",
    "Polyline3D"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L40346"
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
