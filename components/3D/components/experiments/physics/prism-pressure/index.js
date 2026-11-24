import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "prism-pressure",
  "sceneId": "prism-pressure",
  "title": "均匀方柱的自重压强",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "压强与浮力",
  "access": "guest",
  "summary": "",
  "model": "均匀规则方柱 · 自重压强",
  "goal": "改变柱体密度、高度和底面积，区别压力 F 与压强 p，并检验 p=ρgh",
  "camera": [
    4.2,
    3.8,
    8.8
  ],
  "target": [
    0.1,
    1.85,
    0
  ],
  "defaults": {
    "density": 2000,
    "area": 100,
    "height": 20
  },
  "fields": [
    {
      "key": "density",
      "label": "均匀材料密度",
      "min": 800,
      "max": 4000,
      "step": 100,
      "unit": "kg/m³"
    },
    {
      "key": "area",
      "label": "水平底面积",
      "min": 40,
      "max": 160,
      "step": 10,
      "unit": "cm²"
    },
    {
      "key": "height",
      "label": "竖直高度",
      "min": 10,
      "max": 30,
      "step": 1,
      "unit": "cm"
    }
  ],
  "presets": [
    {
      "label": "标准方柱",
      "values": {
        "density": 2000,
        "area": 100,
        "height": 20
      }
    },
    {
      "label": "底面积减半",
      "values": {
        "density": 2000,
        "area": 50,
        "height": 20
      }
    },
    {
      "label": "高度减半",
      "values": {
        "density": 2000,
        "area": 100,
        "height": 10
      }
    },
    {
      "label": "密度加倍",
      "values": {
        "density": 4000,
        "area": 100,
        "height": 20
      }
    }
  ],
  "headers": [
    "密度/(kg/m³)",
    "面积/cm²",
    "高度/cm",
    "体积/cm³",
    "质量/kg",
    "压力/N",
    "平均压强/Pa"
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
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L39085"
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
