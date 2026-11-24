import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "liquid-pressure-demo",
  "sceneId": "liquid-pressure-demo",
  "title": "液面下不同深度的出水速度与射程",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "压强与浮力",
  "access": "guest",
  "summary": "",
  "model": "多孔射流 · 静压水头与水平射程",
  "goal": "比较不同深度的出口速度，并理解落地射程还取决于孔到接水面的高度",
  "camera": [
    7,
    5.7,
    10.8
  ],
  "target": [
    0.1,
    3.25,
    0
  ],
  "defaults": {
    "level": 40,
    "middle": 20,
    "density": 1000,
    "mode": 0
  },
  "fields": [
    {
      "key": "level",
      "label": "自由液面高于接水面",
      "min": 32,
      "max": 50,
      "step": 1,
      "unit": "cm"
    },
    {
      "key": "middle",
      "label": "中孔高于接水面",
      "min": 15,
      "max": 25,
      "step": 1,
      "unit": "cm"
    },
    {
      "key": "density",
      "label": "液体密度",
      "min": 800,
      "max": 1200,
      "step": 100,
      "unit": "kg/m³"
    },
    {
      "key": "mode",
      "label": "开放的小孔",
      "min": 0,
      "max": 3,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 0,
          "label": "三个孔都开放"
        },
        {
          "value": 1,
          "label": "只开低孔"
        },
        {
          "value": 2,
          "label": "只开中孔"
        },
        {
          "value": 3,
          "label": "只开高孔"
        }
      ]
    }
  ],
  "presets": [
    {
      "label": "上下孔等射程",
      "values": {
        "level": 40,
        "middle": 20,
        "density": 1000,
        "mode": 0
      }
    },
    {
      "label": "液位升高",
      "values": {
        "level": 50,
        "middle": 20,
        "density": 1000,
        "mode": 0
      }
    },
    {
      "label": "移动中孔",
      "values": {
        "level": 40,
        "middle": 15,
        "density": 1000,
        "mode": 0
      }
    },
    {
      "label": "更密的液体",
      "values": {
        "level": 40,
        "middle": 20,
        "density": 1200,
        "mode": 0
      }
    }
  ],
  "headers": [
    "液面高/cm",
    "中孔高/cm",
    "密度/(kg/m³)",
    "开孔方式",
    "低孔水头压/Pa",
    "中孔水头压/Pa",
    "高孔水头压/Pa",
    "低孔理论速度/(m/s)",
    "中孔理论速度/(m/s)",
    "高孔理论速度/(m/s)",
    "低孔理论射程/cm",
    "中孔理论射程/cm",
    "高孔理论射程/cm"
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
    "PerforatedPressureColumn"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L39236"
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
