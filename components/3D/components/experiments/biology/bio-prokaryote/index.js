import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "8ae799446380",
  "sceneId": "bio-prokaryote",
  "title": "原核细胞的结构",
  "subject": "biology",
  "subjectZh": "生物",
  "stage": "high",
  "stageZh": "高中",
  "topic": "细胞结构与生命活动",
  "access": "guest",
  "summary": "",
  "model": "具鞭毛杆菌示例 · 原创结构剖面",
  "goal": "从整体到局部观察具鞭毛杆菌示例，对照结构位置与功能",
  "camera": [
    2.8,
    4.1,
    10.2
  ],
  "target": [
    0.3,
    2.45,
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
          "label": "细胞包被"
        },
        {
          "value": 2,
          "label": "拟核"
        },
        {
          "value": 3,
          "label": "核糖体"
        },
        {
          "value": 4,
          "label": "鞭毛与菌毛"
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
    "BioProkaryoteModel"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L21826"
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
