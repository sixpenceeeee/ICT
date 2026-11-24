import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "solenoid",
  "sceneId": "solenoid",
  "title": "观察通电螺线管的磁场与磁极",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "电路与磁场",
  "access": "guest",
  "summary": "",
  "model": "通电螺线管 · 空芯磁场",
  "goal": "改变电流和匝数，按右手定则判定磁极并比较中心磁场",
  "camera": [
    3.5,
    4.3,
    10
  ],
  "target": [
    -0.2,
    1.6,
    0
  ],
  "defaults": {
    "current": 2,
    "turns": 24,
    "reversed": 0,
    "closed": 1
  },
  "fields": [
    {
      "key": "current",
      "label": "电流大小",
      "min": 0,
      "max": 3,
      "step": 0.1,
      "unit": "A"
    },
    {
      "key": "turns",
      "label": "线圈匝数",
      "min": 12,
      "max": 36,
      "step": 4,
      "unit": "匝"
    },
    {
      "key": "reversed",
      "label": "电源极性",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "label": "正向",
          "value": 0
        },
        {
          "label": "反向",
          "value": 1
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
      "label": "正向通电",
      "values": {
        "current": 2,
        "turns": 24,
        "reversed": 0,
        "closed": 1
      }
    },
    {
      "label": "交换磁极",
      "values": {
        "current": 2,
        "turns": 24,
        "reversed": 1,
        "closed": 1
      }
    },
    {
      "label": "增大电流",
      "values": {
        "current": 3,
        "turns": 24,
        "reversed": 0,
        "closed": 1
      }
    },
    {
      "label": "断开电源",
      "values": {
        "closed": 0
      }
    }
  ],
  "headers": [
    "电流大小/A",
    "线圈匝数/匝",
    "电源极性",
    "开关",
    "中心磁感应强度/mT",
    "N极端"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "PowerSupply",
    "KnifeSwitch",
    "SolenoidCoil",
    "MagneticCompass",
    "CopperWire",
    "CircuitTerminal",
    "TerminalBlock",
    "LabBench",
    "CircuitLabelPlate",
    "LabelBadge",
    "ActionButton",
    "LineArrow2D",
    "MetalBlock",
    "BoxBlock",
    "CylinderRod",
    "Polyline3D"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L43814"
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
