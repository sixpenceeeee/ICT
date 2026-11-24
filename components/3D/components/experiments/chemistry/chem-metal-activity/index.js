import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "af3d012b5052",
  "sceneId": "chem-metal-activity",
  "title": "金属的活动性顺序",
  "subject": "chemistry",
  "subjectZh": "化学",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "金属与氧化还原",
  "access": "guest",
  "summary": "",
  "model": "金属活动性 · 双金属置换",
  "goal": "选择金属片和盐溶液，比较置换方向、沉积物与反应上限",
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
    "metal": 2,
    "salt": 3,
    "mass": 0.1,
    "saltMmol": 2
  },
  "fields": [
    {
      "key": "metal",
      "label": "金属片",
      "min": 0,
      "max": 3,
      "step": 1,
      "unit": "",
      "options": [
        {
          "label": "Mg",
          "value": 0
        },
        {
          "label": "Zn",
          "value": 1
        },
        {
          "label": "Fe",
          "value": 2
        },
        {
          "label": "Cu",
          "value": 3
        }
      ]
    },
    {
      "key": "salt",
      "label": "盐溶液金属离子",
      "min": 0,
      "max": 3,
      "step": 1,
      "unit": "",
      "options": [
        {
          "label": "Mg²⁺",
          "value": 0
        },
        {
          "label": "Zn²⁺",
          "value": 1
        },
        {
          "label": "Fe²⁺",
          "value": 2
        },
        {
          "label": "Cu²⁺",
          "value": 3
        }
      ]
    },
    {
      "key": "mass",
      "label": "金属片初始质量",
      "min": 0.05,
      "max": 0.2,
      "step": 0.05,
      "unit": "g"
    },
    {
      "key": "saltMmol",
      "label": "原金属离子量",
      "min": 0.5,
      "max": 3,
      "step": 0.5,
      "unit": "mmol"
    }
  ],
  "presets": [
    {
      "label": "铁置换铜",
      "values": {
        "metal": 2,
        "salt": 3
      }
    },
    {
      "label": "反向不置换",
      "values": {
        "metal": 3,
        "salt": 2
      }
    },
    {
      "label": "镁置换锌",
      "values": {
        "metal": 0,
        "salt": 1
      }
    },
    {
      "label": "同金属对照",
      "values": {
        "metal": 2,
        "salt": 2
      }
    }
  ],
  "headers": [
    "金属片",
    "盐溶液金属离子",
    "金属片初始质量/g",
    "原金属离子量/mmol",
    "演示进度/%",
    "金属片剩/g",
    "析出金属/g",
    "原金属离子剩/mol",
    "观察",
    "模型说明"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "GlassVessel",
    "ReactionBeaker",
    "ReagentBottle",
    "ChemStand",
    "TestTubeClamp",
    "LiquidFill",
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
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L31487"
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
