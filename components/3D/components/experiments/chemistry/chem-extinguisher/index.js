import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "6c3d5b8de686",
  "sceneId": "chem-extinguisher",
  "title": "简易灭火器的设计与制作",
  "subject": "chemistry",
  "subjectZh": "化学",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "燃烧与化学反应",
  "access": "guest",
  "summary": "",
  "model": "简易灭火器 · 小苏打/醋酸产气灭烛",
  "goal": "比较有无原料和导气方向，理解产气与灭烛现象的关系",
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
    "acid": 1,
    "bicarbonate": 1,
    "aim": 1
  },
  "fields": [
    {
      "key": "acid",
      "label": "醋酸溶液",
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
    },
    {
      "key": "aim",
      "label": "导向烛焰",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 0,
          "label": "偏离"
        },
        {
          "value": 1,
          "label": "导向"
        }
      ]
    }
  ],
  "presets": [
    {
      "label": "完整演示",
      "values": {
        "acid": 1,
        "bicarbonate": 1,
        "aim": 1
      }
    },
    {
      "label": "缺少酸",
      "values": {
        "acid": 0
      }
    },
    {
      "label": "缺少小苏打",
      "values": {
        "bicarbonate": 0
      }
    },
    {
      "label": "导气偏离",
      "values": {
        "aim": 0
      }
    }
  ],
  "headers": [
    "醋酸",
    "NaHCO3",
    "导向烛焰",
    "演示进度/%",
    "烛焰",
    "阶段"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "Flame",
    "ConicalFlask",
    "GlassTube",
    "RubberStopper",
    "ReagentBottle",
    "SolidHeap",
    "ParticleCloud",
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
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L33018"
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
