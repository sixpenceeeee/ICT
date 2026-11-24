import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "piston-pump",
  "sceneId": "piston-pump",
  "title": "活塞式抽水机",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "压强与浮力",
  "access": "guest",
  "summary": "",
  "model": "已灌水活塞式抽水机 · 单作用理想排量",
  "goal": "提压活塞，观察两只单向阀如何交替工作，比较缸径、行程与排水量",
  "camera": [
    7.8,
    5.4,
    11.5
  ],
  "target": [
    0.2,
    3.1,
    0
  ],
  "defaults": {
    "diameter": 6,
    "stroke": 10,
    "cycles": 2,
    "period": 4
  },
  "fields": [
    {
      "key": "diameter",
      "label": "泵筒内径",
      "min": 4,
      "max": 8,
      "step": 1,
      "unit": "cm"
    },
    {
      "key": "stroke",
      "label": "活塞行程",
      "min": 5,
      "max": 12,
      "step": 1,
      "unit": "cm"
    },
    {
      "key": "cycles",
      "label": "完整提压次数",
      "min": 1,
      "max": 3,
      "step": 1,
      "unit": "次"
    },
    {
      "key": "period",
      "label": "每次提压用时",
      "min": 2,
      "max": 6,
      "step": 1,
      "unit": "s"
    }
  ],
  "presets": [
    {
      "label": "一次提压",
      "values": {
        "diameter": 6,
        "stroke": 10,
        "cycles": 1,
        "period": 4
      }
    },
    {
      "label": "标准两次",
      "values": {
        "diameter": 6,
        "stroke": 10,
        "cycles": 2,
        "period": 4
      }
    },
    {
      "label": "短行程比较",
      "values": {
        "diameter": 6,
        "stroke": 5,
        "cycles": 2,
        "period": 4
      }
    },
    {
      "label": "大缸径",
      "values": {
        "diameter": 8,
        "stroke": 10,
        "cycles": 2,
        "period": 4
      }
    }
  ],
  "headers": [
    "泵筒内径/cm",
    "行程/cm",
    "完整次数",
    "单次用时/s",
    "累计排量/mL",
    "储水/L",
    "接水/L",
    "阶段"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "ScaleRuler",
    "GlassTank",
    "LabBench",
    "LabelBadge",
    "ActionButton",
    "LineArrow2D",
    "MetalBlock",
    "CylinderRod",
    "Polyline3D",
    "OneWayCheckValve"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L42701"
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
