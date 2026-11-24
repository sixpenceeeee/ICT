import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "elastic-incline",
  "sceneId": "elastic-incline",
  "title": "斜面与顶板对小球的弹力",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "质量、弹力与平衡",
  "access": "guest",
  "summary": "",
  "model": "弹力 · 斜面与水平顶板",
  "goal": "区分斜面的支持与水平顶板的接触，观察受压后各约束力的改变",
  "camera": [
    4.4,
    4.2,
    10.5
  ],
  "target": [
    -0.3,
    2,
    0
  ],
  "defaults": {
    "mass": 500,
    "angle": 30,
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
      "key": "angle",
      "label": "斜面倾角",
      "min": 15,
      "max": 45,
      "step": 1,
      "unit": "°"
    },
    {
      "key": "offset",
      "label": "顶板相对未变形球顶（负值压缩）",
      "min": -6,
      "max": 20,
      "step": 1,
      "unit": "mm"
    }
  ],
  "presets": [
    {
      "label": "顶板刚好接触",
      "values": {
        "mass": 500,
        "angle": 30,
        "offset": 0
      }
    },
    {
      "label": "顶板留间隙",
      "values": {
        "mass": 500,
        "angle": 30,
        "offset": 20
      }
    },
    {
      "label": "顶板压缩 6 mm",
      "values": {
        "mass": 500,
        "angle": 30,
        "offset": -6
      }
    },
    {
      "label": "增大斜面倾角",
      "values": {
        "mass": 500,
        "angle": 45,
        "offset": 0
      }
    }
  ],
  "headers": [
    "球的质量/g",
    "斜面倾角/°",
    "顶板相对未变形球顶（负值压缩）/mm",
    "顶板弹力/N",
    "斜面弹力/N",
    "保持机构拉力/N",
    "斜面等效压缩/mm",
    "水平合力/N",
    "竖直合力/N"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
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
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L40412"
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
