import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "be82c5e82811",
  "sceneId": "chem-chlorate-oxygen",
  "title": "加热氯酸钾制取氧气",
  "subject": "chemistry",
  "subjectZh": "化学",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "空气与气体",
  "access": "guest",
  "summary": "",
  "model": "氯酸钾制氧 · 催化与质量守恒",
  "goal": "比较催化条件，核对KClO₃分解的气体及固体质量",
  "camera": [
    4.4,
    4.7,
    12.8
  ],
  "target": [
    0,
    2.15,
    0
  ],
  "defaults": {
    "mass": 0.3,
    "catalyst": 1,
    "heat": 1
  },
  "fields": [
    {
      "key": "mass",
      "label": "KClO₃初始质量",
      "min": 0.1,
      "max": 0.6,
      "step": 0.1,
      "unit": "g"
    },
    {
      "key": "catalyst",
      "label": "MnO₂催化剂",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "label": "无 / 否",
          "value": 0
        },
        {
          "label": "有 / 是",
          "value": 1
        }
      ]
    },
    {
      "key": "heat",
      "label": "充分加热",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "label": "无 / 否",
          "value": 0
        },
        {
          "label": "有 / 是",
          "value": 1
        }
      ]
    }
  ],
  "presets": [
    {
      "label": "催化并加热",
      "values": {
        "mass": 0.3,
        "catalyst": 1,
        "heat": 1
      }
    },
    {
      "label": "无催化充分加热",
      "values": {
        "catalyst": 0,
        "heat": 1
      }
    },
    {
      "label": "不加热",
      "values": {
        "heat": 0
      }
    },
    {
      "label": "最大样品",
      "values": {
        "mass": 0.6,
        "heat": 1
      }
    }
  ],
  "headers": [
    "KClO₃初始质量/g",
    "MnO₂催化剂",
    "充分加热",
    "演示进度/%",
    "O2干气/mL",
    "KClO3剩/g",
    "KCl/g",
    "O2/g",
    "观察",
    "模型说明"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "AlcoholLamp",
    "Flame",
    "GlassVessel",
    "GraduatedSyringe",
    "GlassTube",
    "RubberStopper",
    "ReagentBottle",
    "ChemStand",
    "TestTubeClamp",
    "LiquidFill",
    "SolidHeap",
    "LabBench",
    "ChemLabBench",
    "BottleLabel",
    "LabelBadge",
    "ActionButton",
    "MetalBlock",
    "CylinderRod"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L31385"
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
