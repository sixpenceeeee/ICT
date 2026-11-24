import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "90e6037b1bf8",
  "sceneId": "bio-dna-replication",
  "title": "DNA分子的复制",
  "subject": "biology",
  "subjectZh": "生物",
  "stage": "high",
  "stageZh": "高中",
  "topic": "遗传信息与分子技术",
  "access": "guest",
  "summary": "",
  "model": "DNA半保留复制 · 分步条件观察",
  "goal": "操控给定阶段与对照条件，比较解旋与模板暴露、互补链合成、两条子代DNA",
  "camera": [
    0.82,
    3.25,
    7.95
  ],
  "target": [
    0.03,
    2.58,
    0
  ],
  "defaults": {
    "stage": 0
  },
  "fields": [
    {
      "key": "stage",
      "label": "分步观察",
      "min": 0,
      "max": 2,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 0,
          "label": "解旋与模板暴露"
        },
        {
          "value": 1,
          "label": "互补链合成"
        },
        {
          "value": 2,
          "label": "两条子代DNA"
        }
      ]
    }
  ],
  "presets": [
    {
      "label": "解旋与模板暴露",
      "values": {
        "stage": 0
      }
    },
    {
      "label": "互补链合成",
      "values": {
        "stage": 1
      }
    },
    {
      "label": "两条子代DNA",
      "values": {
        "stage": 2
      }
    }
  ],
  "headers": [
    "分步观察",
    "当前观察",
    "条件与说明"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "BioSpecimenBench",
    "LabelBadge",
    "LineArrow2D",
    "Polyline3D",
    "BioVesselMesh",
    "BioDNAModel"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L21862"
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
