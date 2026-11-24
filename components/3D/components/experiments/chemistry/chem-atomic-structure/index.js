import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "2e66d9ae67ea",
  "sceneId": "chem-atomic-structure",
  "title": "原子的结构",
  "subject": "chemistry",
  "subjectZh": "化学",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "物质组成与微观结构",
  "access": "guest",
  "summary": "",
  "model": "原子的结构 · 核电荷与同位素",
  "goal": "比较同位素的质子数和中子数，切换整体、核与核子拆分视图",
  "camera": [
    4.2,
    4.6,
    11.9
  ],
  "target": [
    0,
    2.2,
    0
  ],
  "defaults": {
    "isotope": 2,
    "view": 0
  },
  "fields": [
    {
      "key": "isotope",
      "label": "选定同位素",
      "min": 0,
      "max": 6,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 0,
          "label": "氢-1"
        },
        {
          "value": 1,
          "label": "氢-2"
        },
        {
          "value": 2,
          "label": "碳-12"
        },
        {
          "value": 3,
          "label": "碳-13"
        },
        {
          "value": 4,
          "label": "碳-14"
        },
        {
          "value": 5,
          "label": "氯-35"
        },
        {
          "value": 6,
          "label": "氯-37"
        }
      ]
    },
    {
      "key": "view",
      "label": "观察层次",
      "min": 0,
      "max": 2,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 0,
          "label": "原子整体"
        },
        {
          "value": 1,
          "label": "核放大"
        },
        {
          "value": 2,
          "label": "核子拆分"
        }
      ]
    }
  ],
  "presets": [
    {
      "label": "碳-12",
      "values": {
        "isotope": 2,
        "view": 0
      }
    },
    {
      "label": "碳-13",
      "values": {
        "isotope": 3,
        "view": 2
      }
    },
    {
      "label": "碳-14",
      "values": {
        "isotope": 4,
        "view": 2
      }
    },
    {
      "label": "氯-37",
      "values": {
        "isotope": 6,
        "view": 1
      }
    }
  ],
  "headers": [
    "同位素",
    "质子Z",
    "中子N",
    "电子",
    "质量数A",
    "性质"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "LabBench",
    "LabelBadge",
    "ActionButton",
    "MetalBlock",
    "CylinderRod"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L33059"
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
