import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "lamp-power",
  "sceneId": "lamp-power",
  "title": "测量灯泡的电功率",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "电路与磁场",
  "access": "guest",
  "summary": "",
  "model": "灯泡电功率 · 伏安测量",
  "goal": "调节滑动变阻器，读取灯泡电压和电流，计算 P=UI",
  "camera": [
    3.3,
    4.7,
    10.5
  ],
  "target": [
    -0.25,
    1.15,
    0
  ],
  "defaults": {
    "voltage": 3,
    "rheostat": 20,
    "closed": 0
  },
  "fields": [
    {
      "key": "voltage",
      "label": "电源电压",
      "min": 1,
      "max": 3,
      "step": 0.1,
      "unit": "V"
    },
    {
      "key": "rheostat",
      "label": "变阻器接入电阻",
      "min": 0,
      "max": 20,
      "step": 0.5,
      "unit": "Ω"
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
      "label": "接线检查",
      "values": {
        "voltage": 3,
        "rheostat": 20,
        "closed": 0
      }
    },
    {
      "label": "低于额定",
      "values": {
        "voltage": 2,
        "rheostat": 0,
        "closed": 1
      }
    },
    {
      "label": "额定工作",
      "values": {
        "voltage": 2.5,
        "rheostat": 0,
        "closed": 1
      }
    },
    {
      "label": "高于额定",
      "values": {
        "voltage": 3,
        "rheostat": 0,
        "closed": 1
      }
    }
  ],
  "headers": [
    "电源电压/V",
    "变阻器接入电阻/Ω",
    "开关",
    "灯泡电压/V",
    "电流/A",
    "灯泡功率/W",
    "热态电阻/Ω"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "Voltmeter",
    "Ammeter",
    "DCMeter",
    "PedestalMeter",
    "PowerSupply",
    "KnifeSwitch",
    "LightBulb",
    "SlidingRheostat",
    "CopperWire",
    "CircuitTerminal",
    "TerminalBlock",
    "LabBench",
    "CircuitLabelPlate",
    "LabelBadge",
    "MetalBlock",
    "BoxBlock",
    "CylinderRod",
    "Polyline3D"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L43937"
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
