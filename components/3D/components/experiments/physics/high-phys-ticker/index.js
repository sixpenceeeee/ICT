import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "high-phys-ticker",
  "sceneId": "high-phys-ticker",
  "title": "测量匀变速直线运动物体的加速度",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "high",
  "stageZh": "高中",
  "topic": "运动学",
  "access": "guest",
  "summary": "",
  "model": "打点计时器 · 斜轨小车与点迹纸带",
  "goal": "从相邻三点的位移差求加速度，对照不同倾角的纸带。",
  "camera": [
    0.25,
    4.45,
    10.6
  ],
  "target": [
    0,
    1.45,
    0.1
  ],
  "defaults": {
    "angle": 7,
    "index": 8
  },
  "fields": [
    {
      "key": "angle",
      "label": "轨道倾角",
      "min": 2,
      "max": 9,
      "step": 1,
      "unit": "°"
    },
    {
      "key": "index",
      "label": "点迹序号",
      "min": 0,
      "max": 10,
      "step": 1,
      "unit": "× 0.10 s"
    }
  ],
  "presets": [
    {
      "label": "三点刚够测量",
      "values": {
        "index": 2
      }
    },
    {
      "label": "缓坡全段",
      "values": {
        "angle": 3,
        "index": 10
      }
    },
    {
      "label": "陡坡全段",
      "values": {
        "angle": 9,
        "index": 10
      }
    }
  ],
  "headers": [
    "倾角/°",
    "点迹序号",
    "时刻/s",
    "位置/cm",
    "最新点距/cm",
    "逐差加速度/(m/s²)"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "ScaleRuler",
    "DynamicsCart",
    "TiltedRamp",
    "TickerTimer",
    "PaperTape",
    "SupportBracket",
    "LabBench",
    "PhysicsLabBench",
    "InstrumentSignPlate",
    "LabelBadge",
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
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L19850"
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
