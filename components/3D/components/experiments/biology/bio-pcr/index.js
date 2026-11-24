import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "1d61682ac7e3",
  "sceneId": "bio-pcr",
  "title": "PCR扩增",
  "subject": "biology",
  "subjectZh": "生物",
  "stage": "high",
  "stageZh": "高中",
  "topic": "遗传信息与分子技术",
  "access": "guest",
  "summary": "",
  "model": "PCR三阶段与理想扩增 · 分步条件观察",
  "goal": "操控给定阶段与对照条件，比较变性、退火、延伸",
  "camera": [
    0.82,
    4.77,
    9.3
  ],
  "target": [
    0.13,
    1.93,
    0
  ],
  "defaults": {
    "stage": 0,
    "cycles": 3,
    "primers": 1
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
          "label": "变性"
        },
        {
          "value": 1,
          "label": "退火"
        },
        {
          "value": 2,
          "label": "延伸"
        }
      ]
    },
    {
      "key": "cycles",
      "label": "已完成循环数（理论）",
      "min": 0,
      "max": 15,
      "step": 1,
      "unit": "次"
    },
    {
      "key": "primers",
      "label": "引物条件",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 0,
          "label": "缺少引物"
        },
        {
          "value": 1,
          "label": "两种适配引物齐全"
        }
      ]
    }
  ],
  "presets": [
    {
      "label": "变性",
      "values": {
        "stage": 0
      }
    },
    {
      "label": "退火",
      "values": {
        "stage": 1
      }
    },
    {
      "label": "延伸",
      "values": {
        "stage": 2
      }
    }
  ],
  "headers": [
    "分步观察",
    "已完成循环数（理论）/次",
    "引物条件",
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
    "BioPCRCycler"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L21898"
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
