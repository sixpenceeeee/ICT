import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "pendulum",
  "sceneId": "pendulum",
  "title": "探究单摆周期与摆长的关系",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "运动与摩擦",
  "access": "guest",
  "summary": "",
  "model": "理想单摆 · 小角度近似",
  "goal": "只改变摆长，测量 10 次全振动的时间，比较周期",
  "camera": [
    3.3,
    2.8,
    6.8
  ],
  "target": [
    -0.3,
    1.9,
    0
  ],
  "defaults": {
    "length": 1,
    "angle": 8,
    "gravity": 9.81
  },
  "fields": [
    {
      "key": "length",
      "label": "摆长（悬点到球心）",
      "min": 0.4,
      "max": 1.8,
      "step": 0.05,
      "unit": "m"
    },
    {
      "key": "angle",
      "label": "释放角度",
      "min": -12,
      "max": 12,
      "step": 1,
      "unit": "°"
    },
    {
      "key": "gravity",
      "label": "重力加速度",
      "min": 1.62,
      "max": 20,
      "step": 0.01,
      "unit": "m/s²"
    }
  ],
  "presets": [
    {
      "label": "短摆 0.5 m",
      "values": {
        "length": 0.5,
        "angle": 8,
        "gravity": 9.81
      }
    },
    {
      "label": "长摆 1.5 m",
      "values": {
        "length": 1.5,
        "angle": 8,
        "gravity": 9.81
      }
    }
  ],
  "headers": [
    "摆长/m",
    "重力/(m/s²)",
    "摆角/°",
    "10次仿真计时/s",
    "仿真周期/s",
    "理论周期/s"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "ScaleRuler",
    "PendulumBobAssembly",
    "SupportBase",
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
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L48590"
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
