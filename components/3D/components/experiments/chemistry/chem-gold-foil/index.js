import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "1e3e5423ae1c",
  "sceneId": "chem-gold-foil",
  "title": "α 粒子散射与原子核",
  "subject": "chemistry",
  "subjectZh": "化学",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "物质组成与微观结构",
  "access": "guest",
  "summary": "",
  "model": "金箔散射 · 单粒子库仑偏转",
  "goal": "调节入射能量和瞄准距离，比较集中正电荷对α粒子的偏转",
  "camera": [
    4.4,
    4.7,
    12.8
  ],
  "target": [
    0,
    2.15,
    0
  ],
  "defaults": {
    "energy": 5,
    "impact": 100,
    "model": 0
  },
  "fields": [
    {
      "key": "energy",
      "label": "α粒子入射能量",
      "min": 2,
      "max": 8,
      "step": 1,
      "unit": "MeV"
    },
    {
      "key": "impact",
      "label": "瞄准距离 b",
      "min": 10,
      "max": 300,
      "step": 10,
      "unit": "fm"
    },
    {
      "key": "model",
      "label": "散射中心",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "label": "Au核 Z=79",
          "value": 0
        },
        {
          "label": "弱散射 Z=1对照",
          "value": 1
        }
      ]
    }
  ],
  "presets": [
    {
      "label": "近直行",
      "values": {
        "impact": 300,
        "energy": 8,
        "model": 0
      }
    },
    {
      "label": "大角偏转",
      "values": {
        "impact": 10,
        "energy": 2,
        "model": 0
      }
    },
    {
      "label": "默认",
      "values": {
        "impact": 100,
        "energy": 5,
        "model": 0
      }
    },
    {
      "label": "弱场对照",
      "values": {
        "model": 1
      }
    }
  ],
  "headers": [
    "α粒子入射能量/MeV",
    "瞄准距离 b/fm",
    "散射中心",
    "演示进度/%",
    "偏转角/deg",
    "观察",
    "模型说明"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "LabBench",
    "ChemLabBench",
    "LabelBadge",
    "ActionButton",
    "MetalBlock",
    "CylinderRod",
    "Polyline3D"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L31249"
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
