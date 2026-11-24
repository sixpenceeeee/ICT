import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "vessels",
  "sceneId": "vessels",
  "title": "连通器原理",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "压强与浮力",
  "access": "guest",
  "summary": "",
  "model": "连通器 · 静止液面",
  "goal": "向不同粗细的连通管注液，比较两侧静止液面高度",
  "camera": [
    4.5,
    4,
    8.9
  ],
  "target": [
    -0.4,
    1.8,
    0
  ],
  "defaults": {
    "volume": 1800,
    "leftArea": 30,
    "rightArea": 60,
    "density": 1000
  },
  "fields": [
    {
      "key": "volume",
      "label": "底管以上液体体积",
      "min": 100,
      "max": 2000,
      "step": 100,
      "unit": "mL"
    },
    {
      "key": "leftArea",
      "label": "左管截面积",
      "min": 30,
      "max": 150,
      "step": 10,
      "unit": "cm²"
    },
    {
      "key": "rightArea",
      "label": "右管截面积",
      "min": 30,
      "max": 150,
      "step": 10,
      "unit": "cm²"
    },
    {
      "key": "density",
      "label": "同种液体密度",
      "min": 800,
      "max": 1300,
      "step": 50,
      "unit": "kg/m³"
    }
  ],
  "presets": [
    {
      "label": "两管等粗",
      "values": {
        "volume": 1200,
        "leftArea": 60,
        "rightArea": 60,
        "density": 1000
      }
    },
    {
      "label": "一粗一细",
      "values": {
        "volume": 1200,
        "leftArea": 30,
        "rightArea": 120,
        "density": 1000
      }
    },
    {
      "label": "增加液体",
      "values": {
        "volume": 2000,
        "leftArea": 60,
        "rightArea": 120,
        "density": 1000
      }
    }
  ],
  "headers": [
    "底管以上液体体积/mL",
    "左管截面积/cm²",
    "右管截面积/cm²",
    "同种液体密度/kg/m³",
    "共同液面/cm",
    "左管液量/mL",
    "右管液量/mL",
    "竖管底部表压/Pa"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "ScaleRuler",
    "GlassTank",
    "GlassSiphonTube",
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
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L48505"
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
