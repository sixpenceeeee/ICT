import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "f47d9c515520",
  "sceneId": "chem-wax-melting",
  "title": "石蜡的熔化",
  "subject": "chemistry",
  "subjectZh": "化学",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "实验操作与物态变化",
  "access": "guest",
  "summary": "",
  "model": "石蜡熔化 · 水浴与可逆相变",
  "goal": "比较水浴设定和加热/冷却条件，识别固液变化与物质身份不变",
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
    "bath": 70,
    "heat": 1,
    "cycle": 0
  },
  "fields": [
    {
      "key": "bath",
      "label": "水浴设定温度",
      "min": 40,
      "max": 80,
      "step": 5,
      "unit": "°C"
    },
    {
      "key": "heat",
      "label": "加热",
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
      "key": "cycle",
      "label": "过程",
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
      "label": "热水浴",
      "values": {
        "bath": 70,
        "heat": 1,
        "cycle": 0
      }
    },
    {
      "label": "低温水浴",
      "values": {
        "bath": 50
      }
    },
    {
      "label": "熔化后凝固",
      "values": {
        "bath": 70,
        "cycle": 1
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
    "水浴设定/°C",
    "加热",
    "过程",
    "演示进度/%",
    "可见相态",
    "阶段"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "HotPlateHeater",
    "GlassVessel",
    "ChemStand",
    "TestTubeClamp",
    "LiquidFill",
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
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L33164"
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
