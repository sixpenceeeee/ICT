import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "ammeter",
  "sceneId": "ammeter",
  "title": "练习使用电流表",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "电路与磁场",
  "access": "guest",
  "summary": "",
  "model": "直流电流表 · 串联测量",
  "goal": "正确选择量程和接线极性，闭合开关读取电流",
  "camera": [
    3.5,
    4,
    8
  ],
  "target": [
    -0.45,
    1.1,
    0
  ],
  "defaults": {
    "voltage": 3,
    "resistance": 10,
    "closed": 0,
    "range": 0,
    "reversed": 0
  },
  "fields": [
    {
      "key": "voltage",
      "label": "电源电压",
      "min": 1.5,
      "max": 6,
      "step": 0.5,
      "unit": "V"
    },
    {
      "key": "resistance",
      "label": "负载电阻",
      "min": 2,
      "max": 30,
      "step": 1,
      "unit": "Ω"
    },
    {
      "key": "closed",
      "label": "开关状态",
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
    },
    {
      "key": "range",
      "label": "电流表量程",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "label": "0.6 A",
          "value": 0
        },
        {
          "label": "3 A",
          "value": 1
        }
      ]
    },
    {
      "key": "reversed",
      "label": "接线极性",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "label": "正向接线",
          "value": 0
        },
        {
          "label": "反向接线",
          "value": 1
        }
      ]
    }
  ],
  "presets": [
    {
      "label": "正常读数",
      "values": {
        "voltage": 3,
        "resistance": 10,
        "closed": 1,
        "range": 0,
        "reversed": 0
      }
    },
    {
      "label": "小量程超限",
      "values": {
        "voltage": 6,
        "resistance": 5,
        "closed": 1,
        "range": 0,
        "reversed": 0
      }
    },
    {
      "label": "切换大量程",
      "values": {
        "voltage": 6,
        "resistance": 5,
        "closed": 1,
        "range": 1,
        "reversed": 0
      }
    },
    {
      "label": "观察反接",
      "values": {
        "voltage": 3,
        "resistance": 10,
        "closed": 1,
        "range": 0,
        "reversed": 1
      }
    }
  ],
  "headers": [
    "电源电压/V",
    "负载电阻/Ω",
    "开关状态",
    "电流表量程",
    "接线极性",
    "回路理论电流/A",
    "读数有效性"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "Ammeter",
    "DCMeter",
    "FixedResistor",
    "LabBench",
    "LabelBadge",
    "ActionButton",
    "MetalBlock",
    "CylinderRod",
    "Polyline3D"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L48150"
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
