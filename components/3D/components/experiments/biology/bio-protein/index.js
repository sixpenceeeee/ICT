import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "e44fe924c980",
  "sceneId": "bio-protein",
  "title": "基因指导蛋白质合成",
  "subject": "biology",
  "subjectZh": "生物",
  "stage": "high",
  "stageZh": "高中",
  "topic": "遗传信息与分子技术",
  "access": "guest",
  "summary": "",
  "model": "转录与翻译 · 分步条件观察",
  "goal": "操控给定阶段与对照条件，比较细胞核内转录、mRNA输出、核糖体翻译",
  "camera": [
    0.93,
    3.32,
    7.88
  ],
  "target": [
    0.05,
    2.56,
    0
  ],
  "defaults": {
    "stage": 0,
    "codon": 0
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
          "label": "细胞核内转录"
        },
        {
          "value": 1,
          "label": "mRNA输出"
        },
        {
          "value": 2,
          "label": "核糖体翻译"
        }
      ]
    },
    {
      "key": "codon",
      "label": "翻译读码位置",
      "min": 0,
      "max": 4,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 0,
          "label": "AUG · Met"
        },
        {
          "value": 1,
          "label": "GCU · Ala"
        },
        {
          "value": 2,
          "label": "UUU · Phe"
        },
        {
          "value": 3,
          "label": "UAA · 终止"
        },
        {
          "value": 4,
          "label": "释放肽链"
        }
      ]
    }
  ],
  "presets": [
    {
      "label": "细胞核内转录",
      "values": {
        "stage": 0
      }
    },
    {
      "label": "mRNA输出",
      "values": {
        "stage": 1
      }
    },
    {
      "label": "核糖体翻译",
      "values": {
        "stage": 2
      }
    }
  ],
  "headers": [
    "分步观察",
    "翻译读码位置",
    "当前观察",
    "条件与说明"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "BioSpecimenBench",
    "LabelBadge",
    "BioVesselMesh",
    "BioRibosomeTranslation"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L21871"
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
