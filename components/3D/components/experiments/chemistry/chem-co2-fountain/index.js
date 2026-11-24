import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "2e5aca0bdad3",
  "sceneId": "chem-co2-fountain",
  "title": "碱液吸收二氧化碳形成喷泉",
  "subject": "chemistry",
  "subjectZh": "化学",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "空气与气体",
  "access": "guest",
  "summary": "",
  "model": "CO₂喷泉 · 足量碱吸收版本",
  "goal": "对比清水与足量NaOH吸收，认识耗气减压喷泉",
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
    "absorbent": 1,
    "sealed": 1,
    "trigger": 1
  },
  "fields": [
    {
      "key": "absorbent",
      "label": "吸收液",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "label": "清水对照",
          "value": 0
        },
        {
          "label": "足量NaOH溶液",
          "value": 1
        }
      ]
    },
    {
      "key": "sealed",
      "label": "密封",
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
      "key": "trigger",
      "label": "起始注液",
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
      "label": "碱液吸收",
      "values": {
        "absorbent": 1,
        "sealed": 1,
        "trigger": 1
      }
    },
    {
      "label": "清水对照",
      "values": {
        "absorbent": 0
      }
    },
    {
      "label": "漏气对照",
      "values": {
        "sealed": 0
      }
    },
    {
      "label": "未引发",
      "values": {
        "trigger": 0
      }
    }
  ],
  "headers": [
    "吸收液",
    "密封",
    "起始注液",
    "演示进度/%",
    "观察",
    "模型说明"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "GlassVessel",
    "GasJar",
    "DropperPipette",
    "GlassTube",
    "RubberStopper",
    "ReagentBottle",
    "ChemStand",
    "TestTubeClamp",
    "LiquidFill",
    "ParticleCloud",
    "LabBench",
    "ChemLabBench",
    "BottleLabel",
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
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L30897"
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
