import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "circuit",
  "sceneId": "circuit",
  "title": "组装电路",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "电路与磁场",
  "access": "guest",
  "summary": "",
  "model": "组装电路 · 端子连接",
  "goal": "依次连接电源、开关和灯泡，形成完整串联回路",
  "camera": [
    3,
    4.5,
    9
  ],
  "target": [
    -0.3,
    1.2,
    0
  ],
  "defaults": {
    "voltage": 2.5,
    "wires": 0,
    "closed": 0
  },
  "fields": [
    {
      "key": "voltage",
      "label": "电源电压",
      "min": 1.5,
      "max": 3,
      "step": 0.1,
      "unit": "V"
    },
    {
      "key": "wires",
      "label": "已接导线",
      "min": 0,
      "max": 3,
      "step": 1,
      "unit": "",
      "options": [
        {
          "label": "未接线",
          "value": 0
        },
        {
          "label": "第 1 段完成",
          "value": 1
        },
        {
          "label": "第 2 段完成",
          "value": 2
        },
        {
          "label": "三段全部完成",
          "value": 3
        }
      ]
    },
    {
      "key": "closed",
      "label": "开关",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "label": "断开",
          "value": 0
        },
        {
          "label": "闭合",
          "value": 1
        }
      ]
    }
  ],
  "presets": [
    {
      "label": "从头组装",
      "values": {
        "voltage": 2.5,
        "wires": 0,
        "closed": 0
      }
    },
    {
      "label": "缺少回路",
      "values": {
        "voltage": 2.5,
        "wires": 2,
        "closed": 1
      }
    },
    {
      "label": "接好待合闸",
      "values": {
        "voltage": 2.5,
        "wires": 3,
        "closed": 0
      }
    },
    {
      "label": "点亮灯泡",
      "values": {
        "voltage": 2.5,
        "wires": 3,
        "closed": 1
      }
    }
  ],
  "headers": [
    "电源电压/V",
    "已接导线",
    "开关",
    "回路完整",
    "电流/A",
    "灯泡功率/W"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "PowerSupply",
    "KnifeSwitch",
    "LightBulb",
    "CopperWire",
    "CircuitTerminal",
    "TerminalBlock",
    "LabBench",
    "CircuitLabelPlate",
    "LabelBadge",
    "ActionButton",
    "MetalBlock",
    "BoxBlock",
    "CylinderRod",
    "Polyline3D"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L43875"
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
