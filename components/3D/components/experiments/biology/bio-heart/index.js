import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "d52651d590fd",
  "sceneId": "bio-heart",
  "title": "心脏的结构和功能",
  "subject": "biology",
  "subjectZh": "生物",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "人体结构与功能",
  "access": "guest",
  "summary": "",
  "model": "心脏四腔与单向通路 · 原创结构剖面",
  "goal": "从整体到局部观察心脏四腔与单向通路，对照结构位置与功能",
  "camera": [
    1.13,
    3.62,
    9.5
  ],
  "target": [
    0.12,
    2.88,
    0
  ],
  "defaults": {
    "part": 0,
    "spread": 0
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
          "label": "右心房 → 右心室"
        },
        {
          "value": 2,
          "label": "右心室 → 肺"
        },
        {
          "value": 3,
          "label": "左心房 → 左心室"
        },
        {
          "value": 4,
          "label": "左心室 → 全身"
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
    }
  ],
  "headers": [
    "观察要点",
    "观察展开量/%",
    "当前观察",
    "条件与说明"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "LabelBadge",
    "BioHeartModel"
  ],
  "assets": [
    "public/assets/heart-volume.worker-DbPF_SIE.js"
  ],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L21781"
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
