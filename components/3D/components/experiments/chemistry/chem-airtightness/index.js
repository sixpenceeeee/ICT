import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "0758f541bffc",
  "sceneId": "chem-airtightness",
  "title": "检查装置气密性",
  "subject": "chemistry",
  "subjectZh": "化学",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "实验操作与物态变化",
  "access": "guest",
  "summary": "",
  "model": "气密性 · 温热与冷却回吸",
  "goal": "观察温热排气和冷却液柱，避免把无气泡直接判成漏气",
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
    "sealed": 1,
    "warm": 1
  },
  "fields": [
    {
      "key": "sealed",
      "label": "塞口密封",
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
      "key": "warm",
      "label": "温热后冷却",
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
      "label": "密封且温热",
      "values": {
        "sealed": 1,
        "warm": 1
      }
    },
    {
      "label": "漏气对照",
      "values": {
        "sealed": 0
      }
    },
    {
      "label": "不温热",
      "values": {
        "sealed": 1,
        "warm": 0
      }
    }
  ],
  "headers": [
    "塞口密封",
    "温热后冷却",
    "演示进度/%",
    "观察",
    "模型说明"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "GlassVessel",
    "ConicalFlask",
    "ReactionBeaker",
    "GlassTube",
    "RubberStopper",
    "ChemStand",
    "TestTubeClamp",
    "LiquidFill",
    "ParticleCloud",
    "LabBench",
    "ChemLabBench",
    "LabelBadge",
    "ActionButton",
    "MetalBlock",
    "CylinderRod"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L31287"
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
