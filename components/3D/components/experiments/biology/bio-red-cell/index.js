import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "edcb47500c64",
  "sceneId": "bio-red-cell",
  "title": "观察红细胞的吸水和失水",
  "subject": "biology",
  "subjectZh": "生物",
  "stage": "high",
  "stageZh": "高中",
  "topic": "细胞结构与生命活动",
  "access": "guest",
  "summary": "",
  "model": "成熟人红细胞与外液 · 分步条件观察",
  "goal": "操控给定阶段与对照条件，比较等渗、高渗、低渗",
  "camera": [
    1.18,
    3.53,
    7.38
  ],
  "target": [
    0.1,
    2.61,
    0
  ],
  "defaults": {
    "tonicity": 0,
    "exposure": 0
  },
  "fields": [
    {
      "key": "tonicity",
      "label": "外液相对张力",
      "min": 0,
      "max": 2,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 0,
          "label": "等渗"
        },
        {
          "value": 1,
          "label": "高渗"
        },
        {
          "value": 2,
          "label": "低渗"
        }
      ]
    },
    {
      "key": "exposure",
      "label": "低渗处理观察点",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 0,
          "label": "吸水膨胀阶段"
        },
        {
          "value": 1,
          "label": "足够低渗 / 时间导致溶血"
        }
      ]
    }
  ],
  "presets": [
    {
      "label": "等渗",
      "values": {
        "tonicity": 0
      }
    },
    {
      "label": "高渗",
      "values": {
        "tonicity": 1
      }
    },
    {
      "label": "低渗",
      "values": {
        "tonicity": 2
      }
    }
  ],
  "headers": [
    "外液相对张力",
    "低渗处理观察点",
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
    "BioVesselMesh"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L21907"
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
