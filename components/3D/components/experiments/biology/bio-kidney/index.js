import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "feb35b281a1f",
  "sceneId": "bio-kidney",
  "title": "肾脏结构及肾单位",
  "subject": "biology",
  "subjectZh": "生物",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "人体结构与功能",
  "access": "guest",
  "summary": "",
  "model": "肾脏剖面与肾单位 · 原创结构剖面",
  "goal": "从整体到局部观察肾脏剖面与肾单位，对照结构位置与功能",
  "camera": [
    0.59,
    3.52,
    10
  ],
  "target": [
    0.13,
    2.63,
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
          "label": "皮质与髓质"
        },
        {
          "value": 2,
          "label": "肾小球与肾小囊"
        },
        {
          "value": 3,
          "label": "肾小管"
        },
        {
          "value": 4,
          "label": "集合管 → 肾盂"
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
    "BioKidneyModel"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L21790"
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
