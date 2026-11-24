import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "high-phys-induction",
  "sceneId": "high-phys-induction",
  "title": "探究产生感应电流的条件",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "high",
  "stageZh": "高中",
  "topic": "电磁感应",
  "access": "guest",
  "summary": "",
  "model": "铜线圈与中心零位检流计 · 磁通变化与回路条件",
  "goal": "分别改变磁体速度、磁极和开关状态，区分磁通、感应电动势与感应电流。",
  "camera": [
    -0.37,
    4.27,
    9.37
  ],
  "target": [
    0,
    1.36,
    0.03
  ],
  "defaults": {
    "distance": 18,
    "speed": -60,
    "turns": 360,
    "pole": 0,
    "closed": 1
  },
  "fields": [
    {
      "key": "distance",
      "label": "磁体与线圈中心距",
      "min": 6,
      "max": 40,
      "step": 1,
      "unit": "cm"
    },
    {
      "key": "speed",
      "label": "轴向速度（靠近为负）",
      "min": -90,
      "max": 90,
      "step": 5,
      "unit": "cm/s"
    },
    {
      "key": "turns",
      "label": "线圈匝数",
      "min": 90,
      "max": 450,
      "step": 45,
      "unit": "匝"
    },
    {
      "key": "pole",
      "label": "朝向线圈的磁极",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "label": "N 极",
          "value": 0
        },
        {
          "label": "S 极",
          "value": 1
        }
      ]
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
      "label": "静止",
      "values": {
        "speed": 0,
        "closed": 1
      }
    },
    {
      "label": "N 极靠近",
      "values": {
        "pole": 0,
        "speed": -60,
        "closed": 1
      }
    },
    {
      "label": "N 极远离",
      "values": {
        "pole": 0,
        "speed": 60,
        "closed": 1
      }
    },
    {
      "label": "靠近 · 开路",
      "values": {
        "pole": 0,
        "speed": -60,
        "closed": 0
      }
    }
  ],
  "headers": [
    "中心距/cm",
    "速度/(cm/s)",
    "匝数",
    "磁极",
    "回路",
    "单匝磁通/mWb",
    "电动势/mV",
    "感应电流/mA"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "CompactSwitch",
    "SolenoidCoil",
    "BarMagnet",
    "InsulatedWire",
    "BindingPost",
    "LabBench",
    "PhysicsLabBench",
    "InstrumentSignPlate",
    "ActionButton",
    "DraggableHandle",
    "OverlayPlot",
    "MetalBlock",
    "MachinedBlock",
    "CylinderRod",
    "MetalCylinder",
    "Polyline3D"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L20471"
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
