import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "high-phys-interference",
  "sceneId": "high-phys-interference",
  "title": "用双缝干涉实验测量光的波长",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "high",
  "stageZh": "高中",
  "topic": "波动光学",
  "access": "guest",
  "summary": "",
  "model": "双缝光具座 · 有限缝宽条纹与测量游标",
  "goal": "把游标对准已知级次的亮纹，用多级距离反求激光波长。",
  "camera": [
    -4.1,
    4.14,
    9.37
  ],
  "target": [
    0.05,
    1.36,
    0.08
  ],
  "defaults": {
    "color": 0,
    "separation": 0.32,
    "length": 1.1,
    "order": 1,
    "reading": 2.18
  },
  "fields": [
    {
      "key": "color",
      "label": "激光颜色",
      "min": 0,
      "max": 2,
      "step": 1,
      "unit": "",
      "options": [
        {
          "label": "红光",
          "value": 0
        },
        {
          "label": "绿光",
          "value": 1
        },
        {
          "label": "蓝光",
          "value": 2
        }
      ]
    },
    {
      "key": "separation",
      "label": "双缝间距 d",
      "min": 0.28,
      "max": 0.58,
      "step": 0.02,
      "unit": "mm"
    },
    {
      "key": "length",
      "label": "双缝到光屏 L",
      "min": 0.6,
      "max": 1.4,
      "step": 0.05,
      "unit": "m"
    },
    {
      "key": "order",
      "label": "目标亮纹级次 n",
      "min": 1,
      "max": 3,
      "step": 1,
      "unit": "级"
    },
    {
      "key": "reading",
      "label": "游标距中央亮纹",
      "min": 0,
      "max": 10,
      "step": 0.01,
      "unit": "mm"
    }
  ],
  "presets": [
    {
      "label": "第一级 · 待对准",
      "values": {
        "order": 1,
        "reading": 1.6
      }
    },
    {
      "label": "第三级 · 待对准",
      "values": {
        "order": 3,
        "reading": 5.8
      }
    },
    {
      "label": "拉远光屏",
      "values": {
        "length": 1.4
      }
    }
  ],
  "headers": [
    "颜色",
    "缝距/mm",
    "屏距/m",
    "目标级次",
    "游标读数/mm",
    "反求波长/nm",
    "对准状态"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "ScaleRuler",
    "SupportBracket",
    "KnobWheel",
    "LabBench",
    "PhysicsLabBench",
    "InstrumentSignPlate",
    "LabelBadge",
    "DraggableHandle",
    "OverlayPlot",
    "MetalBlock",
    "MachinedBlock",
    "CylinderRod",
    "MetalCylinder",
    "Polyline3D",
    "DoubleSlitScreen",
    "InterferenceFringePlate",
    "OpticalSlideHolder"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L20576"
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
