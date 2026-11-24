import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "galileo-incline",
  "sceneId": "galileo-incline",
  "title": "伽利略理想斜面实验",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "运动与摩擦",
  "access": "guest",
  "summary": "",
  "model": "实心球纯滚动 · 双斜面思想实验",
  "goal": "从同一高度释放滚动球，逐渐降低右坡，观察回升高度和运动距离",
  "camera": [
    4.7,
    4.4,
    11.2
  ],
  "target": [
    1,
    1.3,
    0
  ],
  "defaults": {
    "height": 12,
    "angle": 20,
    "mass": 50
  },
  "fields": [
    {
      "key": "height",
      "label": "球心释放高度",
      "min": 8,
      "max": 16,
      "step": 1,
      "unit": "cm"
    },
    {
      "key": "angle",
      "label": "右侧斜面倾角",
      "min": 0,
      "max": 30,
      "step": 10,
      "unit": "",
      "options": [
        {
          "value": 30,
          "label": "30°"
        },
        {
          "value": 20,
          "label": "20°"
        },
        {
          "value": 10,
          "label": "10°"
        },
        {
          "value": 0,
          "label": "水平 0°"
        }
      ]
    },
    {
      "key": "mass",
      "label": "滚动球质量",
      "min": 30,
      "max": 100,
      "step": 10,
      "unit": "g"
    }
  ],
  "presets": [
    {
      "label": "右坡20°",
      "values": {
        "height": 12,
        "angle": 20,
        "mass": 50
      }
    },
    {
      "label": "右坡30°",
      "values": {
        "height": 12,
        "angle": 30,
        "mass": 50
      }
    },
    {
      "label": "右坡10°",
      "values": {
        "height": 12,
        "angle": 10,
        "mass": 50
      }
    },
    {
      "label": "水平极限",
      "values": {
        "height": 12,
        "angle": 0,
        "mass": 50
      }
    }
  ],
  "headers": [
    "释放高度/cm",
    "右坡角/°",
    "球质量/g",
    "仿真时刻/s",
    "当前球心高度/cm",
    "累计路程/cm",
    "速度/m·s⁻¹",
    "平动能/J",
    "转动能/J",
    "阶段"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "ScaleRuler",
    "LabBench",
    "LabelBadge",
    "ActionButton",
    "MetalBlock",
    "CylinderRod",
    "Polyline3D",
    "GalileoRamp"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L36377"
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
