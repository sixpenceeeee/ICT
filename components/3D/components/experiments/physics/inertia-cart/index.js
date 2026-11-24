import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "inertia-cart",
  "sceneId": "inertia-cart",
  "title": "小车制动时载荷的惯性",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "运动与摩擦",
  "access": "guest",
  "summary": "",
  "model": "制动小车 · 自由载荷与固定载荷",
  "goal": "比较小车制动时载荷是否继续前移，理解惯性、摩擦与约束的作用",
  "camera": [
    4.5,
    4.5,
    11.4
  ],
  "target": [
    -0.3,
    1.3,
    0
  ],
  "defaults": {
    "speed": 60,
    "brake": 150,
    "coefficient": 0.15,
    "mass": 200,
    "strapped": 0
  },
  "fields": [
    {
      "key": "speed",
      "label": "小车初速度",
      "min": 30,
      "max": 70,
      "step": 10,
      "unit": "cm/s"
    },
    {
      "key": "brake",
      "label": "小车制动用时",
      "min": 100,
      "max": 400,
      "step": 50,
      "unit": "ms"
    },
    {
      "key": "coefficient",
      "label": "载荷与车面摩擦因数",
      "min": 0.1,
      "max": 0.3,
      "step": 0.05,
      "unit": ""
    },
    {
      "key": "mass",
      "label": "载荷质量",
      "min": 100,
      "max": 400,
      "step": 100,
      "unit": "g"
    },
    {
      "key": "strapped",
      "label": "载荷状态",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 0,
          "label": "自由放置"
        },
        {
          "value": 1,
          "label": "固定带约束"
        }
      ]
    }
  ],
  "presets": [
    {
      "label": "急停 · 自由载荷",
      "values": {
        "speed": 60,
        "brake": 150,
        "coefficient": 0.15,
        "mass": 200,
        "strapped": 0
      }
    },
    {
      "label": "缓慢制动",
      "values": {
        "speed": 30,
        "brake": 400,
        "coefficient": 0.15,
        "mass": 200,
        "strapped": 0
      }
    },
    {
      "label": "固定载荷",
      "values": {
        "speed": 60,
        "brake": 150,
        "coefficient": 0.15,
        "mass": 200,
        "strapped": 1
      }
    },
    {
      "label": "更粗糙车面",
      "values": {
        "speed": 60,
        "brake": 150,
        "coefficient": 0.3,
        "mass": 200,
        "strapped": 0
      }
    }
  ],
  "headers": [
    "初速度/cm·s⁻¹",
    "制动时间/ms",
    "摩擦因数",
    "载荷质量/g",
    "固定状态",
    "仿真时刻/s",
    "小车位移/cm",
    "载荷位移/cm",
    "相对前移/cm",
    "车速/m·s⁻¹",
    "载荷速度/m·s⁻¹",
    "摩擦生热/J",
    "阶段"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "ScaleRuler",
    "WheeledCart",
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
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L36498"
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
