import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "resistance-motion",
  "sceneId": "resistance-motion",
  "title": "阻力对物体运动的影响",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "运动与摩擦",
  "access": "guest",
  "summary": "",
  "model": "水平小车 · 恒定等效阻力",
  "goal": "保持相同初速度，比较不同阻力条件下小车的减速和运动距离",
  "camera": [
    4.2,
    4.1,
    10.5
  ],
  "target": [
    0.2,
    1.3,
    0
  ],
  "defaults": {
    "speed": 60,
    "coefficient": 0.1,
    "mass": 400
  },
  "fields": [
    {
      "key": "speed",
      "label": "释放初速度",
      "min": 30,
      "max": 80,
      "step": 10,
      "unit": "cm/s"
    },
    {
      "key": "coefficient",
      "label": "阻力条件",
      "min": 0,
      "max": 0.2,
      "step": 0.05,
      "unit": "",
      "options": [
        {
          "value": 0,
          "label": "理想无阻力"
        },
        {
          "value": 0.05,
          "label": "较小阻力 c=0.05"
        },
        {
          "value": 0.1,
          "label": "中等阻力 c=0.10"
        },
        {
          "value": 0.2,
          "label": "较大阻力 c=0.20"
        }
      ]
    },
    {
      "key": "mass",
      "label": "小车总质量",
      "min": 200,
      "max": 800,
      "step": 100,
      "unit": "g"
    }
  ],
  "presets": [
    {
      "label": "中等阻力",
      "values": {
        "speed": 60,
        "coefficient": 0.1,
        "mass": 400
      }
    },
    {
      "label": "较小阻力",
      "values": {
        "speed": 60,
        "coefficient": 0.05,
        "mass": 400
      }
    },
    {
      "label": "较大阻力",
      "values": {
        "speed": 60,
        "coefficient": 0.2,
        "mass": 400
      }
    },
    {
      "label": "理想无阻力",
      "values": {
        "speed": 60,
        "coefficient": 0,
        "mass": 400
      }
    }
  ],
  "headers": [
    "初速度/cm·s⁻¹",
    "等效阻力系数",
    "总质量/g",
    "仿真时刻/s",
    "当前距离/cm",
    "当前速度/m·s⁻¹",
    "阻力耗能/J",
    "阶段"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "ScaleRuler",
    "BrassWeight",
    "WheeledCart",
    "LabBench",
    "LabelBadge",
    "ActionButton",
    "LineArrow2D",
    "MetalBlock",
    "CylinderRod",
    "Polyline3D"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L36258"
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
