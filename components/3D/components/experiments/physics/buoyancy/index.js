import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "buoyancy",
  "sceneId": "buoyancy",
  "title": "探究浮力的大小与排开液体所受重力的关系",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "压强与浮力",
  "access": "guest",
  "summary": "",
  "model": "浮力 · 阿基米德原理",
  "goal": "逐渐浸入物块，比较重力减示数与排开液体的重力",
  "camera": [
    4.5,
    4.3,
    9
  ],
  "target": [
    -0.4,
    1.95,
    0
  ],
  "defaults": {
    "mass": 800,
    "volume": 200,
    "immersion": 50,
    "density": 1000
  },
  "fields": [
    {
      "key": "mass",
      "label": "物体质量",
      "min": 700,
      "max": 1200,
      "step": 50,
      "unit": "g"
    },
    {
      "key": "volume",
      "label": "物体体积",
      "min": 100,
      "max": 500,
      "step": 10,
      "unit": "cm³"
    },
    {
      "key": "immersion",
      "label": "浸入体积比例",
      "min": 0,
      "max": 100,
      "step": 1,
      "unit": "%"
    },
    {
      "key": "density",
      "label": "液体密度",
      "min": 800,
      "max": 1300,
      "step": 50,
      "unit": "kg/m³"
    }
  ],
  "presets": [
    {
      "label": "空气中",
      "values": {
        "immersion": 0
      }
    },
    {
      "label": "半浸入",
      "values": {
        "immersion": 50
      }
    },
    {
      "label": "完全浸没",
      "values": {
        "immersion": 100
      }
    },
    {
      "label": "盐水中浸没",
      "values": {
        "immersion": 100,
        "density": 1200
      }
    }
  ],
  "headers": [
    "物体质量/g",
    "物体体积/cm³",
    "浸入体积比例/%",
    "液体密度/kg/m³",
    "重力/N",
    "测力计/N",
    "浮力/N",
    "排液质量/g"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "SpringDynamometer",
    "ScaleRuler",
    "RetortStand",
    "GlassTank",
    "GlassSiphonTube",
    "LabBench",
    "LabelBadge",
    "ActionButton",
    "LineArrow2D",
    "MetalBlock",
    "BoxBlock",
    "CylinderRod",
    "Polyline3D",
    "OverflowCup"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L48271"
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
