import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "stacked-pressure",
  "sceneId": "stacked-pressure",
  "title": "叠放物体在不同接触面上的压强",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "压强与浮力",
  "access": "guest",
  "summary": "",
  "model": "固体叠加 · 分开两个受力面",
  "goal": "比较上块对下块、整个组合对桌面的压力与压强，避免混用受力面积",
  "camera": [
    4.5,
    3.7,
    9
  ],
  "target": [
    0.2,
    1.45,
    0
  ],
  "defaults": {
    "densityA": 2000,
    "areaA": 150,
    "heightA": 10,
    "densityB": 4000,
    "areaB": 50,
    "heightB": 8,
    "stacked": 1
  },
  "fields": [
    {
      "key": "densityA",
      "label": "下块密度",
      "min": 800,
      "max": 3000,
      "step": 100,
      "unit": "kg/m³"
    },
    {
      "key": "areaA",
      "label": "下块底面积",
      "min": 100,
      "max": 225,
      "step": 25,
      "unit": "cm²"
    },
    {
      "key": "heightA",
      "label": "下块高度",
      "min": 6,
      "max": 12,
      "step": 1,
      "unit": "cm"
    },
    {
      "key": "densityB",
      "label": "上块密度",
      "min": 800,
      "max": 5000,
      "step": 100,
      "unit": "kg/m³"
    },
    {
      "key": "areaB",
      "label": "上块底面积",
      "min": 25,
      "max": 100,
      "step": 25,
      "unit": "cm²"
    },
    {
      "key": "heightB",
      "label": "上块高度",
      "min": 4,
      "max": 10,
      "step": 1,
      "unit": "cm"
    },
    {
      "key": "stacked",
      "label": "上块位置",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 0,
          "label": "独立托盘"
        },
        {
          "value": 1,
          "label": "叠在下块上"
        }
      ]
    }
  ],
  "presets": [
    {
      "label": "标准叠放",
      "values": {
        "densityA": 2000,
        "areaA": 150,
        "heightA": 10,
        "densityB": 4000,
        "areaB": 50,
        "heightB": 8,
        "stacked": 1
      }
    },
    {
      "label": "移开上块",
      "values": {
        "densityA": 2000,
        "areaA": 150,
        "heightA": 10,
        "densityB": 4000,
        "areaB": 50,
        "heightB": 8,
        "stacked": 0
      }
    },
    {
      "label": "上块更致密",
      "values": {
        "densityA": 2000,
        "areaA": 150,
        "heightA": 10,
        "densityB": 5000,
        "areaB": 50,
        "heightB": 8,
        "stacked": 1
      }
    },
    {
      "label": "扩大下块底面",
      "values": {
        "densityA": 2000,
        "areaA": 225,
        "heightA": 10,
        "densityB": 4000,
        "areaB": 50,
        "heightB": 8,
        "stacked": 1
      }
    }
  ],
  "headers": [
    "下密度/(kg/m³)",
    "下面积/cm²",
    "下高度/cm",
    "上密度/(kg/m³)",
    "上面积/cm²",
    "上高度/cm",
    "位置",
    "块间压力/N",
    "块间压强/Pa",
    "桌面压力/N",
    "桌面压强/Pa"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "LabBench",
    "SpecimenNamePlate",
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
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L39145"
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
