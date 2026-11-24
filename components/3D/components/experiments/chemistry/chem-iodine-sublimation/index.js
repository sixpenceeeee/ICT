import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "90848d933cf6",
  "sceneId": "chem-iodine-sublimation",
  "title": "观察碘的升华与凝华",
  "subject": "chemistry",
  "subjectZh": "化学",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "实验操作与物态变化",
  "access": "guest",
  "summary": "",
  "model": "碘升华 · 紫色蒸气与冷面凝华",
  "goal": "在低于熔点的水浴中观察蒸气及冷面晶体，比较加热/冷却条件",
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
    "heat": 1,
    "cold": 1,
    "cycle": 0
  },
  "fields": [
    {
      "key": "heat",
      "label": "80°C 水浴",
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
      "key": "cold",
      "label": "表面冷却",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 0,
          "label": "无冰对照"
        },
        {
          "value": 1,
          "label": "冰冷面"
        }
      ]
    },
    {
      "key": "cycle",
      "label": "观察过程",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 0,
          "label": "加热观察"
        },
        {
          "value": 1,
          "label": "加热后冷却"
        }
      ]
    }
  ],
  "presets": [
    {
      "label": "升华与凝华",
      "values": {
        "heat": 1,
        "cold": 1,
        "cycle": 0
      }
    },
    {
      "label": "无冰对照",
      "values": {
        "cold": 0
      }
    },
    {
      "label": "加热后冷却",
      "values": {
        "cold": 0,
        "cycle": 1
      }
    },
    {
      "label": "常温观察",
      "values": {
        "heat": 0
      }
    }
  ],
  "headers": [
    "加热",
    "冰冷面",
    "过程",
    "演示进度/%",
    "冷面观察",
    "阶段"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "HotPlateHeater",
    "GlassVessel",
    "SublimationDish",
    "LiquidFill",
    "SolidHeap",
    "GasDiffusionCloud",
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
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L33247"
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
