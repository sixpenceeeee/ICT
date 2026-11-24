import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "friction-board",
  "sceneId": "friction-board",
  "title": "抽动木板测量滑动摩擦力",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "运动与摩擦",
  "access": "guest",
  "summary": "",
  "model": "滑动摩擦力（二）· 固定测力计抽板",
  "goal": "木盒和测力计保持不动，抽动下方木板，辨认摩擦方向由相对滑动决定",
  "camera": [
    4.1,
    3.8,
    10.5
  ],
  "target": [
    0.4,
    1.2,
    0
  ],
  "defaults": {
    "mass": 500,
    "mu": 0.3,
    "distance": 20
  },
  "fields": [
    {
      "key": "mass",
      "label": "固定木盒与配重总质量",
      "min": 200,
      "max": 1000,
      "step": 100,
      "unit": "g"
    },
    {
      "key": "mu",
      "label": "木盒—板 μk（给定）",
      "min": 0.15,
      "max": 0.5,
      "step": 0.01,
      "unit": ""
    },
    {
      "key": "distance",
      "label": "木板向右取样行程",
      "min": 0,
      "max": 40,
      "step": 1,
      "unit": "cm"
    }
  ],
  "presets": [
    {
      "label": "固定测力计取样",
      "values": {
        "mass": 500,
        "mu": 0.3,
        "distance": 20
      }
    },
    {
      "label": "增加木盒配重",
      "values": {
        "mass": 1000,
        "mu": 0.3,
        "distance": 20
      }
    },
    {
      "label": "减小接触阻力",
      "values": {
        "mass": 500,
        "mu": 0.15,
        "distance": 20
      }
    },
    {
      "label": "抽板到40cm",
      "values": {
        "mass": 500,
        "mu": 0.3,
        "distance": 40
      }
    }
  ],
  "headers": [
    "木盒总质量/g",
    "μk",
    "板行程/cm",
    "木盒位移/cm",
    "测力计/N",
    "木盒摩擦方向",
    "界面耗散/J"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "SpringDynamometer",
    "DynamometerHook",
    "ScaleRuler",
    "MetricRailScale",
    "BrassWeight",
    "StackedWeight",
    "LabBench",
    "BenchPad",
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
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L37696"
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
