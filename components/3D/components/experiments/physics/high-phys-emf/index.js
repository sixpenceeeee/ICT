import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "high-phys-emf",
  "sceneId": "high-phys-emf",
  "title": "测量电源的电动势和内阻",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "high",
  "stageZh": "高中",
  "topic": "闭合电路",
  "access": "guest",
  "summary": "",
  "model": "闭合电路 · 电池、滑动变阻器与伏安表",
  "goal": "用不同负载下的两组 I、U 读数求直线截距和斜率，测定电源的电动势与内阻。",
  "camera": [
    0.5,
    5.2,
    10.2
  ],
  "target": [
    0,
    1.03,
    0.03
  ],
  "defaults": {
    "emf": 4.5,
    "internal": 1.2,
    "load": 6,
    "closed": 1
  },
  "fields": [
    {
      "key": "emf",
      "label": "电源设定 E",
      "min": 1.5,
      "max": 6,
      "step": 0.1,
      "unit": "V"
    },
    {
      "key": "internal",
      "label": "电源设定内阻",
      "min": 0.2,
      "max": 2.5,
      "step": 0.1,
      "unit": "Ω"
    },
    {
      "key": "load",
      "label": "外电阻",
      "min": 2,
      "max": 18,
      "step": 0.5,
      "unit": "Ω"
    },
    {
      "key": "closed",
      "label": "回路状态",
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
      "label": "采样 A · 3 Ω",
      "values": {
        "load": 3,
        "closed": 1
      }
    },
    {
      "label": "采样 B · 12 Ω",
      "values": {
        "load": 12,
        "closed": 1
      }
    },
    {
      "label": "开路对照",
      "values": {
        "closed": 0
      }
    }
  ],
  "headers": [
    "开关",
    "外电阻/Ω",
    "电流/A",
    "端电压/V"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "CompactVoltmeter",
    "CompactAmmeter",
    "DCSourceBox",
    "CompactSwitch",
    "SlidingRheostat",
    "InsulatedWire",
    "BindingPost",
    "SupportBracket",
    "KnobWheel",
    "LabBench",
    "PhysicsLabBench",
    "InstrumentSignPlate",
    "ActionButton",
    "DraggableHandle",
    "OverlayPlot",
    "MetalBlock",
    "MachinedBlock",
    "CylinderRod",
    "MetalCylinder"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L20372"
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
