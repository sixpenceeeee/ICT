import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "880792910eeb",
  "sceneId": "chem-iron-burn",
  "title": "铁丝在氧气中燃烧",
  "subject": "chemistry",
  "subjectZh": "化学",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "空气与气体",
  "access": "guest",
  "summary": "",
  "model": "铁丝与氧气 · 发光、火星与固体增重",
  "goal": "比较铁或氧气不足的情况，观察黑色产物并理解固体增重来自氧",
  "camera": [
    4.2,
    4.4,
    10.7
  ],
  "target": [
    0,
    2.15,
    0
  ],
  "defaults": {
    "mass": 0.3,
    "oxygen": 200,
    "ignite": 1
  },
  "fields": [
    {
      "key": "mass",
      "label": "铁丝初始质量",
      "min": 0.1,
      "max": 0.6,
      "step": 0.1,
      "unit": "g"
    },
    {
      "key": "oxygen",
      "label": "纯氧初始体积",
      "min": 100,
      "max": 300,
      "step": 50,
      "unit": "mL"
    },
    {
      "key": "ignite",
      "label": "引燃条件",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 0,
          "label": "未引燃"
        },
        {
          "value": 1,
          "label": "已引燃"
        }
      ]
    }
  ],
  "presets": [
    {
      "label": "标准燃烧",
      "values": {
        "mass": 0.3,
        "oxygen": 200,
        "ignite": 1
      }
    },
    {
      "label": "氧气不足",
      "values": {
        "mass": 0.6,
        "oxygen": 100,
        "ignite": 1
      }
    },
    {
      "label": "铁丝较少",
      "values": {
        "mass": 0.1,
        "oxygen": 300,
        "ignite": 1
      }
    },
    {
      "label": "未引燃对照",
      "values": {
        "ignite": 0
      }
    }
  ],
  "headers": [
    "Fe初始/g",
    "O2初始/mL",
    "引燃",
    "演示进度/%",
    "Fe3O4/g",
    "Fe剩余/g",
    "O2剩余/mL",
    "结合氧/g",
    "阶段"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "Flame",
    "GlassVessel",
    "ReagentBottle",
    "ChemStand",
    "TestTubeClamp",
    "LiquidFill",
    "SolidHeap",
    "ParticleCloud",
    "LabBench",
    "BottleLabel",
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
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L34582"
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
