import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "7a5205e87332",
  "sceneId": "bio-seed",
  "title": "观察种子的结构",
  "subject": "biology",
  "subjectZh": "生物",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "植物器官与光合作用",
  "access": "guest",
  "summary": "",
  "model": "菜豆与玉米种子 · 原创结构剖面",
  "goal": "从整体到局部观察菜豆与玉米种子，对照结构位置与功能",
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
    "spread": 50,
    "kind": 0
  },
  "fields": [
    {
      "key": "part",
      "label": "观察要点",
      "min": 0,
      "max": 3,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 0,
          "label": "整体观察"
        },
        {
          "value": 1,
          "label": "保护结构"
        },
        {
          "value": 2,
          "label": "储藏结构"
        },
        {
          "value": 3,
          "label": "胚"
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
      "key": "kind",
      "label": "种子类型",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 0,
          "label": "菜豆 · 双子叶"
        },
        {
          "value": 1,
          "label": "玉米 · 单子叶"
        }
      ]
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
      "label": "玉米颖果",
      "values": {
        "kind": 1,
        "part": 0,
        "spread": 60
      }
    }
  ],
  "headers": [
    "观察要点",
    "观察展开量/%",
    "种子类型",
    "当前观察",
    "条件与说明"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "BioSpecimenBench",
    "LabelBadge",
    "ActionButton",
    "BioVesselMesh"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L21754"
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
