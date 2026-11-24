import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "equal-pressure-cut",
  "sceneId": "equal-pressure-cut",
  "title": "相同初始压强下的柱体切割对照",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "压强与浮力",
  "access": "guest",
  "summary": "",
  "model": "水平切割 · 初压强相同",
  "goal": "构造两个初压强相同的均匀柱体，切去相同厚度后比较剩余压强",
  "camera": [
    5.1,
    5.2,
    10.8
  ],
  "target": [
    0.25,
    1.9,
    0
  ],
  "defaults": {
    "areaA": 80,
    "areaB": 160,
    "heightA": 20,
    "heightB": 30,
    "cut": 0,
    "initialPressure": 2000
  },
  "fields": [
    {
      "key": "initialPressure",
      "label": "共同初始压强",
      "min": 1000,
      "max": 5000,
      "step": 250,
      "unit": "Pa"
    },
    {
      "key": "areaA",
      "label": "甲底面积",
      "min": 60,
      "max": 120,
      "step": 10,
      "unit": "cm²"
    },
    {
      "key": "areaB",
      "label": "乙底面积",
      "min": 120,
      "max": 180,
      "step": 10,
      "unit": "cm²"
    },
    {
      "key": "heightA",
      "label": "甲原高",
      "min": 12,
      "max": 24,
      "step": 1,
      "unit": "cm"
    },
    {
      "key": "heightB",
      "label": "乙原高",
      "min": 18,
      "max": 30,
      "step": 1,
      "unit": "cm"
    },
    {
      "key": "cut",
      "label": "切除厚度 / 较矮柱原高",
      "min": 0,
      "max": 80,
      "step": 1,
      "unit": "%"
    }
  ],
  "presets": [
    {
      "label": "未切割比较",
      "values": {
        "areaA": 80,
        "areaB": 160,
        "heightA": 20,
        "heightB": 30,
        "cut": 0,
        "initialPressure": 2000
      }
    },
    {
      "label": "切去等厚",
      "values": {
        "areaA": 80,
        "areaB": 160,
        "heightA": 20,
        "heightB": 30,
        "cut": 40,
        "initialPressure": 2000
      }
    },
    {
      "label": "原高相同",
      "values": {
        "areaA": 80,
        "areaB": 160,
        "heightA": 20,
        "heightB": 20,
        "cut": 40,
        "initialPressure": 2000
      }
    },
    {
      "label": "切去更多",
      "values": {
        "areaA": 80,
        "areaB": 160,
        "heightA": 20,
        "heightB": 30,
        "cut": 80,
        "initialPressure": 2000
      }
    }
  ],
  "headers": [
    "共同初压强/Pa",
    "甲面积/cm²",
    "乙面积/cm²",
    "甲原高/cm",
    "乙原高/cm",
    "切除比例/%",
    "共同切厚/cm",
    "甲密度/(kg/m³)",
    "乙密度/(kg/m³)",
    "甲剩余压力/N",
    "乙剩余压力/N",
    "甲剩余压强/Pa",
    "乙剩余压强/Pa",
    "甲移走质量/kg",
    "乙移走质量/kg"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "ScaleRuler",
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
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L39235"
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
