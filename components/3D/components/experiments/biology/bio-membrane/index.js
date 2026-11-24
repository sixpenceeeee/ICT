import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "9cb49bb46a4d",
  "sceneId": "bio-membrane",
  "title": "生物膜的流动镶嵌模型",
  "subject": "biology",
  "subjectZh": "生物",
  "stage": "high",
  "stageZh": "高中",
  "topic": "细胞结构与生命活动",
  "access": "guest",
  "summary": "",
  "model": "流动镶嵌模型 · 原创结构剖面",
  "goal": "从整体到局部观察流动镶嵌模型，对照结构位置与功能",
  "camera": [
    1.45,
    4.55,
    8.7
  ],
  "target": [
    0,
    2.66,
    0
  ],
  "defaults": {
    "part": 0,
    "position": 0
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
          "label": "磷脂双分子层"
        },
        {
          "value": 2,
          "label": "膜蛋白"
        },
        {
          "value": 3,
          "label": "细胞表面糖链"
        }
      ]
    },
    {
      "key": "position",
      "label": "膜蛋白侧向位置",
      "min": -80,
      "max": 80,
      "step": 10,
      "unit": "%示意行程"
    }
  ],
  "presets": [
    {
      "label": "整体观察",
      "values": {
        "part": 0
      }
    },
    {
      "label": "侧向移位",
      "values": {
        "part": 0,
        "position": 60
      }
    }
  ],
  "headers": [
    "观察要点",
    "膜蛋白侧向位置/%示意行程",
    "当前观察",
    "条件与说明"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "BioSpecimenBench",
    "LabelBadge",
    "BioVesselMesh",
    "BioMembraneModel"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L21835"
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
