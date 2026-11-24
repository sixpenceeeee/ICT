import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "c7dbd656dca5",
  "sceneId": "bio-meiosis",
  "title": "减数分裂中的染色体分离",
  "subject": "biology",
  "subjectZh": "生物",
  "stage": "high",
  "stageZh": "高中",
  "topic": "细胞增殖",
  "access": "guest",
  "summary": "",
  "model": "2n=4 减数分裂 · 分步条件观察",
  "goal": "操控给定阶段与对照条件，比较联会 / 中期Ⅰ、后期Ⅰ、第一次分裂完成、后期Ⅱ、第二次分裂完成",
  "camera": [
    0.68,
    3.44,
    8.16
  ],
  "target": [
    0.06,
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
      "max": 4,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 0,
          "label": "联会 / 中期Ⅰ"
        },
        {
          "value": 1,
          "label": "后期Ⅰ"
        },
        {
          "value": 2,
          "label": "第一次分裂完成"
        },
        {
          "value": 3,
          "label": "后期Ⅱ"
        },
        {
          "value": 4,
          "label": "第二次分裂完成"
        }
      ]
    }
  ],
  "presets": [
    {
      "label": "联会 / 中期Ⅰ",
      "values": {
        "stage": 0
      }
    },
    {
      "label": "后期Ⅰ",
      "values": {
        "stage": 1
      }
    },
    {
      "label": "第一次分裂完成",
      "values": {
        "stage": 2
      }
    },
    {
      "label": "后期Ⅱ",
      "values": {
        "stage": 3
      }
    },
    {
      "label": "第二次分裂完成",
      "values": {
        "stage": 4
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
    "MeiosisChromosomeStage",
    "BioVesselMesh"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L21853"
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
