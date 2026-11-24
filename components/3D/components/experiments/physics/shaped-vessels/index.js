import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "shaped-vessels",
  "sceneId": "shaped-vessels",
  "title": "同液同深时不同杯形的底部压强",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "压强与浮力",
  "access": "guest",
  "summary": "",
  "model": "形杯 · 同底面积、同液体、同高度",
  "goal": "比较三种杯形的底部压强、底压力和液重，分清底面压力与整杯去皮称重",
  "camera": [
    5.2,
    4.9,
    11.6
  ],
  "target": [
    0.2,
    2.1,
    0
  ],
  "defaults": {
    "area": 100,
    "level": 20,
    "density": 1000,
    "flare": 40
  },
  "fields": [
    {
      "key": "area",
      "label": "三杯共同底面积",
      "min": 60,
      "max": 120,
      "step": 10,
      "unit": "cm²"
    },
    {
      "key": "level",
      "label": "共同液高",
      "min": 10,
      "max": 25,
      "step": 1,
      "unit": "cm"
    },
    {
      "key": "density",
      "label": "共同液体密度",
      "min": 800,
      "max": 1200,
      "step": 100,
      "unit": "kg/m³"
    },
    {
      "key": "flare",
      "label": "杯口半径收放比例",
      "min": 20,
      "max": 60,
      "step": 10,
      "unit": "%"
    }
  ],
  "presets": [
    {
      "label": "同液等高",
      "values": {
        "area": 100,
        "level": 20,
        "density": 1000,
        "flare": 40
      }
    },
    {
      "label": "液面升高",
      "values": {
        "area": 100,
        "level": 25,
        "density": 1000,
        "flare": 40
      }
    },
    {
      "label": "杯形更接近",
      "values": {
        "area": 100,
        "level": 20,
        "density": 1000,
        "flare": 20
      }
    },
    {
      "label": "杯口差异增大",
      "values": {
        "area": 100,
        "level": 20,
        "density": 1000,
        "flare": 60
      }
    }
  ],
  "headers": [
    "底面积/cm²",
    "液高/cm",
    "液体密度/(kg/m³)",
    "杯口收放/%",
    "共同底压/Pa",
    "共同底压力/N",
    "收口体积/mL",
    "直筒体积/mL",
    "扩口体积/mL",
    "收口去皮支持/N",
    "直筒去皮支持/N",
    "扩口去皮支持/N",
    "收口壁力/N",
    "直筒壁力/N",
    "扩口壁力/N"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "ScaleRuler",
    "LabBench",
    "SpecimenNamePlate",
    "LabelBadge",
    "ActionButton",
    "LineArrow2D",
    "MetalBlock",
    "CylinderRod",
    "Polyline3D"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L39316"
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
