import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "ab50ac931c4e",
  "sceneId": "chem-co2-funnel",
  "title": "长颈漏斗制取二氧化碳的液封条件",
  "subject": "chemistry",
  "subjectZh": "化学",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "空气与气体",
  "access": "guest",
  "summary": "",
  "model": "CO₂长颈漏斗 · 液封条件",
  "goal": "调整漏斗管口与液面的关系，比较正确导气和漏气路径",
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
    "depth": 1,
    "sealed": 1,
    "acid": 1
  },
  "fields": [
    {
      "key": "depth",
      "label": "漏斗下端位置",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "label": "露出液面",
          "value": 0
        },
        {
          "label": "浸入液面",
          "value": 1
        }
      ]
    },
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
      "key": "acid",
      "label": "稀盐酸",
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
      "label": "液封正确",
      "values": {
        "depth": 1,
        "sealed": 1,
        "acid": 1
      }
    },
    {
      "label": "漏斗露口",
      "values": {
        "depth": 0
      }
    },
    {
      "label": "塞口漏气",
      "values": {
        "sealed": 0
      }
    },
    {
      "label": "无酸",
      "values": {
        "acid": 0
      }
    }
  ],
  "headers": [
    "漏斗下端位置",
    "塞口密封",
    "稀盐酸",
    "演示进度/%",
    "观察",
    "模型说明"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "GlassVessel",
    "ConicalFlask",
    "GlassTube",
    "RubberStopper",
    "ChemStand",
    "TestTubeClamp",
    "SolidHeap",
    "ParticleCloud",
    "LabBench",
    "ChemLabBench",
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
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L31315"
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
