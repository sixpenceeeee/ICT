import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "6ee8b89dd90f",
  "sceneId": "chem-alcohol-flame",
  "title": "酒精灯的火焰",
  "subject": "chemistry",
  "subjectZh": "化学",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "实验操作与物态变化",
  "access": "guest",
  "summary": "",
  "model": "酒精灯 · 三层火焰比较",
  "goal": "选择木条接触层次，观察等时接触时的炭化差别",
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
    "lit": 1,
    "zone": 2
  },
  "fields": [
    {
      "key": "lit",
      "label": "点燃",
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
      "key": "zone",
      "label": "木条接触区域",
      "min": 0,
      "max": 2,
      "step": 1,
      "unit": "",
      "options": [
        {
          "label": "焰心",
          "value": 0
        },
        {
          "label": "内焰",
          "value": 1
        },
        {
          "label": "外焰",
          "value": 2
        }
      ]
    }
  ],
  "presets": [
    {
      "label": "观察外焰",
      "values": {
        "lit": 1,
        "zone": 2
      }
    },
    {
      "label": "观察内焰",
      "values": {
        "zone": 1
      }
    },
    {
      "label": "观察焰心",
      "values": {
        "zone": 0
      }
    },
    {
      "label": "熄灭",
      "values": {
        "lit": 0
      }
    }
  ],
  "headers": [
    "点燃",
    "木条接触区域",
    "演示进度/%",
    "观察",
    "模型说明"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "AlcoholLamp",
    "Flame",
    "ChemStand",
    "TestTubeClamp",
    "LiquidFill",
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
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L31154"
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
