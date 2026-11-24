import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "5d7a4bb96dde",
  "sceneId": "chem-water-hardness",
  "title": "用肥皂水区分软水和硬水",
  "subject": "chemistry",
  "subjectZh": "化学",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "水、溶液与结晶",
  "access": "guest",
  "summary": "",
  "model": "皂液检验 · 软水、硬水与煮沸",
  "goal": "以等体积软水作参照，比较皂垢、泡沫和煮沸对不同硬度来源的作用",
  "camera": [
    4.2,
    4.5,
    11.9
  ],
  "target": [
    0,
    2.1,
    0
  ],
  "defaults": {
    "sample": 1,
    "boiled": 0,
    "soap": 1,
    "shake": 1
  },
  "fields": [
    {
      "key": "sample",
      "label": "待检水样",
      "min": 0,
      "max": 2,
      "step": 1,
      "unit": "",
      "options": [
        {
          "label": "软水对照",
          "value": 0
        },
        {
          "label": "Ca(HCO₃)₂暂时硬水",
          "value": 1
        },
        {
          "label": "MgSO₄永久硬水",
          "value": 2
        }
      ]
    },
    {
      "key": "boiled",
      "label": "已煮沸冷却并分离沉淀",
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
      "key": "soap",
      "label": "加入皂液",
      "min": 0,
      "max": 2,
      "step": 1,
      "unit": "",
      "options": [
        {
          "label": "未加入",
          "value": 0
        },
        {
          "label": "同量少量皂液",
          "value": 1
        },
        {
          "label": "超过耗皂量的过量皂液",
          "value": 2
        }
      ]
    },
    {
      "key": "shake",
      "label": "相同条件振荡",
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
      "label": "软水对照",
      "values": {
        "sample": 0,
        "boiled": 0,
        "soap": 1,
        "shake": 1
      }
    },
    {
      "label": "暂时硬水",
      "values": {
        "sample": 1,
        "boiled": 0
      }
    },
    {
      "label": "煮沸后软化",
      "values": {
        "sample": 1,
        "boiled": 1
      }
    },
    {
      "label": "永久硬度仍在",
      "values": {
        "sample": 2,
        "boiled": 1
      }
    },
    {
      "label": "硬水加过量皂液",
      "values": {
        "sample": 2,
        "boiled": 0,
        "soap": 2
      }
    },
    {
      "label": "不振荡",
      "values": {
        "shake": 0
      }
    }
  ],
  "headers": [
    "待检水样",
    "已煮沸冷却并分离沉淀",
    "加入皂液",
    "相同条件振荡",
    "演示进度/%",
    "处理后仍有硬度",
    "形成皂垢",
    "泡沫观察",
    "观察",
    "模型说明"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "GlassVessel",
    "DropperPipette",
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
    "CylinderRod",
    "SoapFoamColumn"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L28747"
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
