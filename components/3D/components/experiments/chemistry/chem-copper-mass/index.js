import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "aba9caecc96a",
  "sceneId": "chem-copper-mass",
  "title": "铜与氧气反应前后质量的测定",
  "subject": "chemistry",
  "subjectZh": "化学",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "燃烧与化学反应",
  "access": "guest",
  "summary": "",
  "model": "铜氧化 · 开放与密闭的称量边界",
  "goal": "先加热后冷却，区分固体增重和密闭体系总质量守恒",
  "camera": [
    4.2,
    4.6,
    11.9
  ],
  "target": [
    0,
    2.2,
    0
  ],
  "defaults": {
    "mass": 1,
    "oxygen": 200,
    "system": 0,
    "heat": 1
  },
  "fields": [
    {
      "key": "mass",
      "label": "铜初始质量",
      "min": 0.5,
      "max": 2,
      "step": 0.5,
      "unit": "g"
    },
    {
      "key": "system",
      "label": "体系边界",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 0,
          "label": "开放空气"
        },
        {
          "value": 1,
          "label": "密闭纯氧"
        }
      ]
    },
    {
      "key": "oxygen",
      "label": "密闭时初始 O₂ 体积",
      "min": 25,
      "max": 400,
      "step": 25,
      "unit": "mL"
    },
    {
      "key": "heat",
      "label": "加热",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 0,
          "label": "不加热"
        },
        {
          "value": 1,
          "label": "加热"
        }
      ]
    }
  ],
  "presets": [
    {
      "label": "开放空气",
      "values": {
        "mass": 1,
        "oxygen": 200,
        "system": 0,
        "heat": 1
      }
    },
    {
      "label": "密闭氧不足",
      "values": {
        "system": 1,
        "oxygen": 50
      }
    },
    {
      "label": "密闭氧足量",
      "values": {
        "system": 1,
        "oxygen": 400
      }
    },
    {
      "label": "不加热对照",
      "values": {
        "heat": 0
      }
    }
  ],
  "headers": [
    "Cu初始/g",
    "体系",
    "初始O2/mL",
    "加热",
    "演示进度/%",
    "Cu剩/g",
    "CuO/g",
    "结合氧/g",
    "固体/g",
    "体系初始/g",
    "冷却后体系/g",
    "阶段"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "HotPlateHeater",
    "GlassVessel",
    "RubberStopper",
    "WireGauzeRing",
    "ElectronicBalance",
    "SolidHeap",
    "LabBench",
    "LabelBadge",
    "ActionButton",
    "MetalBlock",
    "CylinderRod"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L32973"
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
