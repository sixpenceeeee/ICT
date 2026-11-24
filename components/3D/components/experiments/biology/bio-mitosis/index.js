import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "3f128cf14d8b",
  "sceneId": "bio-mitosis",
  "title": "有丝分裂中的染色体变化",
  "subject": "biology",
  "subjectZh": "生物",
  "stage": "high",
  "stageZh": "高中",
  "topic": "细胞增殖",
  "access": "guest",
  "summary": "",
  "model": "2n=4 动物细胞有丝分裂 · 分步条件观察",
  "goal": "操控给定阶段与对照条件，比较复制后前期、中期、后期、胞质分裂完成",
  "camera": [
    0.64,
    3.36,
    8.05
  ],
  "target": [
    0.05,
    2.62,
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
      "max": 3,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 0,
          "label": "复制后前期"
        },
        {
          "value": 1,
          "label": "中期"
        },
        {
          "value": 2,
          "label": "后期"
        },
        {
          "value": 3,
          "label": "胞质分裂完成"
        }
      ]
    }
  ],
  "presets": [
    {
      "label": "复制后前期",
      "values": {
        "stage": 0
      }
    },
    {
      "label": "中期",
      "values": {
        "stage": 1
      }
    },
    {
      "label": "后期",
      "values": {
        "stage": 2
      }
    },
    {
      "label": "胞质分裂完成",
      "values": {
        "stage": 3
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
    "MitosisChromosomeStage",
    "BioVesselMesh"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L21844"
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
