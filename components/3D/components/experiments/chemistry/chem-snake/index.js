import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "3d08f07ac6e4",
  "sceneId": "chem-snake",
  "title": "糖与碳酸氢钠受热后的炭化与膨松",
  "subject": "chemistry",
  "subjectZh": "化学",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "燃烧与化学反应",
  "access": "guest",
  "summary": "",
  "model": "糖 / 碳酸氢钠版 · 炭化与多孔固体",
  "goal": "比较缺少糖、缺少碳酸氢钠和不加热时的现象，理解产气与炭化协同作用",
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
    "heat": 1,
    "sugar": 1,
    "bicarbonate": 1
  },
  "fields": [
    {
      "key": "heat",
      "label": "加热条件",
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
    },
    {
      "key": "sugar",
      "label": "糖",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 0,
          "label": "无"
        },
        {
          "value": 1,
          "label": "有"
        }
      ]
    },
    {
      "key": "bicarbonate",
      "label": "碳酸氢钠",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 0,
          "label": "无"
        },
        {
          "value": 1,
          "label": "有"
        }
      ]
    }
  ],
  "presets": [
    {
      "label": "炭化与膨松",
      "values": {
        "heat": 1,
        "sugar": 1,
        "bicarbonate": 1
      }
    },
    {
      "label": "缺少膨松剂",
      "values": {
        "bicarbonate": 0
      }
    },
    {
      "label": "缺少糖",
      "values": {
        "sugar": 0
      }
    },
    {
      "label": "不加热",
      "values": {
        "heat": 0
      }
    }
  ],
  "headers": [
    "加热",
    "糖",
    "碳酸氢钠",
    "演示进度/%",
    "现象"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "Flame",
    "ReagentBottle",
    "SolidHeap",
    "LabBench",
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
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L34856"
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
