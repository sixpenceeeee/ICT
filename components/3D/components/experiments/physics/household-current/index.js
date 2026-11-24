import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "household-current",
  "sceneId": "household-current",
  "title": "家庭电路中电流过大的原因",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "电路与磁场",
  "access": "guest",
  "summary": "",
  "model": "家庭电路 · 并联负载与过电流",
  "goal": "比较同时使用较多电器和短路两种情况，观察总电流与保护断开",
  "camera": [
    3.8,
    4.3,
    12
  ],
  "target": [
    -0.2,
    2,
    0
  ],
  "defaults": {
    "heater": 0,
    "kettle": 1,
    "light": 1,
    "fan": 0,
    "short": 0,
    "breaker": 1
  },
  "fields": [
    {
      "key": "heater",
      "label": "电热器 · 2200 W",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "label": "关闭",
          "value": 0
        },
        {
          "label": "开启",
          "value": 1
        }
      ]
    },
    {
      "key": "kettle",
      "label": "电水壶 · 1800 W",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "label": "关闭",
          "value": 0
        },
        {
          "label": "开启",
          "value": 1
        }
      ]
    },
    {
      "key": "light",
      "label": "照明 · 100 W",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "label": "关闭",
          "value": 0
        },
        {
          "label": "开启",
          "value": 1
        }
      ]
    },
    {
      "key": "fan",
      "label": "风扇 · 200 W",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "label": "关闭",
          "value": 0
        },
        {
          "label": "开启",
          "value": 1
        }
      ]
    },
    {
      "key": "short",
      "label": "故障支路",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "label": "无短接",
          "value": 0
        },
        {
          "label": "低阻短接",
          "value": 1
        }
      ]
    },
    {
      "key": "breaker",
      "label": "总开关",
      "min": 0,
      "max": 2,
      "step": 1,
      "unit": "",
      "options": [
        {
          "label": "手动断开",
          "value": 0
        },
        {
          "label": "试合闸",
          "value": 1
        },
        {
          "label": "保护断开",
          "value": 2
        }
      ]
    }
  ],
  "presets": [
    {
      "label": "正常用电",
      "values": {
        "heater": 0,
        "kettle": 1,
        "light": 1,
        "fan": 0,
        "short": 0,
        "breaker": 1
      }
    },
    {
      "label": "同时开启大负载",
      "values": {
        "heater": 1,
        "kettle": 1,
        "light": 1,
        "fan": 1,
        "short": 0,
        "breaker": 1
      }
    },
    {
      "label": "短接故障",
      "values": {
        "heater": 0,
        "kettle": 1,
        "light": 1,
        "fan": 0,
        "short": 1,
        "breaker": 1
      }
    },
    {
      "label": "故障清除待复位",
      "values": {
        "heater": 0,
        "kettle": 1,
        "light": 1,
        "fan": 0,
        "short": 0,
        "breaker": 2
      }
    }
  ],
  "headers": [
    "电热器 · 2200 W",
    "电水壶 · 1800 W",
    "照明 · 100 W",
    "风扇 · 200 W",
    "故障支路",
    "总开关",
    "预期合闸电流/A",
    "实际总电流/A",
    "实际母线电压/V",
    "实际电器功率/W",
    "实际线路耗散/W",
    "原因判定"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "LabBench",
    "LabelBadge",
    "ActionButton",
    "MetalBlock",
    "BoxBlock",
    "CylinderRod",
    "Polyline3D",
    "ElectricHeater",
    "ElectricKettle",
    "DeskLamp",
    "ElectricFan",
    "WallSocketUnit"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L40257"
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
