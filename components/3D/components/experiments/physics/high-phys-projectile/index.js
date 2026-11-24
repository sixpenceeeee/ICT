import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "high-phys-projectile",
  "sceneId": "high-phys-projectile",
  "title": "探究平抛运动的特点",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "high",
  "stageZh": "高中",
  "topic": "曲线运动",
  "access": "guest",
  "summary": "",
  "model": "双球同步释放台 · 平抛与竖直下落",
  "goal": "同高度同时释放两个球，比较同一时刻的高度和水平位移。",
  "camera": [
    2.65,
    4.12,
    10.15
  ],
  "target": [
    0,
    1.7,
    0.12
  ],
  "defaults": {
    "height": 1.15,
    "speed": 4.2,
    "progress": 68
  },
  "fields": [
    {
      "key": "height",
      "label": "释放高度",
      "min": 0.5,
      "max": 1.3,
      "step": 0.05,
      "unit": "m"
    },
    {
      "key": "speed",
      "label": "水平初速度",
      "min": 1,
      "max": 5.7,
      "step": 0.1,
      "unit": "m/s"
    },
    {
      "key": "progress",
      "label": "观察进度",
      "min": 0,
      "max": 100,
      "step": 2,
      "unit": "%"
    }
  ],
  "presets": [
    {
      "label": "释放瞬间",
      "values": {
        "progress": 0
      }
    },
    {
      "label": "飞行中",
      "values": {
        "progress": 60
      }
    },
    {
      "label": "落地对比",
      "values": {
        "progress": 100
      }
    }
  ],
  "headers": [
    "释放高度/m",
    "水平初速度/(m/s)",
    "时刻/s",
    "水平位移/m",
    "两球高度/m",
    "竖直速度/(m/s)",
    "触垫时间/s"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "ScaleRuler",
    "SupportBracket",
    "LabBench",
    "PhysicsLabBench",
    "LabelBadge",
    "DraggableHandle",
    "OverlayPlot",
    "MetalBlock",
    "MachinedBlock",
    "CylinderRod",
    "MetalCylinder",
    "MetalSphere",
    "Polyline3D",
    "ProjectileLauncher"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L20140"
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
