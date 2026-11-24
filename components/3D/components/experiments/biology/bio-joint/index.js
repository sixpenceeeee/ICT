import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "338280420778",
  "sceneId": "bio-joint",
  "title": "关节的结构",
  "subject": "biology",
  "subjectZh": "生物",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "人体结构与功能",
  "access": "guest",
  "summary": "",
  "model": "滑膜关节剖面 · 原创结构剖面",
  "goal": "从整体到局部观察滑膜关节剖面，对照结构位置与功能",
  "camera": [
    3.65,
    4.38,
    8.36
  ],
  "target": [
    0.02,
    3,
    0
  ],
  "defaults": {
    "part": 0,
    "spread": 0,
    "angle": 0
  },
  "fields": [
    {
      "key": "part",
      "label": "观察要点",
      "min": 0,
      "max": 4,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 0,
          "label": "整体观察"
        },
        {
          "value": 1,
          "label": "关节面与软骨"
        },
        {
          "value": 2,
          "label": "关节囊"
        },
        {
          "value": 3,
          "label": "关节腔"
        },
        {
          "value": 4,
          "label": "韧带"
        }
      ]
    },
    {
      "key": "spread",
      "label": "观察展开量",
      "min": 0,
      "max": 100,
      "step": 5,
      "unit": "%"
    },
    {
      "key": "angle",
      "label": "膝关节屈曲角",
      "min": 0,
      "max": 60,
      "step": 5,
      "unit": "°（示意）"
    }
  ],
  "presets": [
    {
      "label": "整体观察",
      "values": {
        "part": 0,
        "spread": 0
      }
    },
    {
      "label": "展开观察",
      "values": {
        "part": 0,
        "spread": 75
      }
    },
    {
      "label": "屈曲45°",
      "values": {
        "part": 0,
        "angle": 45,
        "spread": 0
      }
    }
  ],
  "headers": [
    "观察要点",
    "观察展开量/%",
    "膝关节屈曲角/°（示意）",
    "当前观察",
    "条件与说明"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "LabelBadge",
    "BioJointModel"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L21817"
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
