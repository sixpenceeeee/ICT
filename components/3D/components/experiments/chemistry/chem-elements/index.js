import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "d59c9f48ca46",
  "sceneId": "chem-elements",
  "title": "比较原子与离子的组成",
  "subject": "chemistry",
  "subjectZh": "化学",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "物质组成与微观结构",
  "access": "guest",
  "summary": "",
  "model": "元素探索 · 原子与离子的组成",
  "goal": "切换粒子并比较质子、中子、电子，观察得失电子时元素身份保持不变",
  "camera": [
    4,
    4.1,
    11.5
  ],
  "target": [
    0,
    2.7,
    0
  ],
  "defaults": {
    "species": 5,
    "view": 0
  },
  "fields": [
    {
      "key": "species",
      "label": "粒子选择",
      "min": 0,
      "max": 9,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 0,
          "label": "H · 氢原子"
        },
        {
          "value": 1,
          "label": "H⁺ · 氢离子"
        },
        {
          "value": 2,
          "label": "C · 碳原子"
        },
        {
          "value": 3,
          "label": "O · 氧原子"
        },
        {
          "value": 4,
          "label": "O²⁻ · 氧离子"
        },
        {
          "value": 5,
          "label": "Na · 钠原子"
        },
        {
          "value": 6,
          "label": "Na⁺ · 钠离子"
        },
        {
          "value": 7,
          "label": "Cl · 氯原子"
        },
        {
          "value": 8,
          "label": "Cl⁻ · 氯离子"
        },
        {
          "value": 9,
          "label": "Ar · 氩原子"
        }
      ]
    },
    {
      "key": "view",
      "label": "观察层次",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 0,
          "label": "核与电子层"
        },
        {
          "value": 1,
          "label": "聚焦原子核"
        }
      ]
    }
  ],
  "presets": [
    {
      "label": "Na 原子",
      "values": {
        "species": 5,
        "view": 0
      }
    },
    {
      "label": "Na⁺ 离子",
      "values": {
        "species": 6,
        "view": 0
      }
    },
    {
      "label": "Cl 原子",
      "values": {
        "species": 7,
        "view": 0
      }
    },
    {
      "label": "Cl⁻ 离子",
      "values": {
        "species": 8,
        "view": 0
      }
    }
  ],
  "headers": [
    "粒子",
    "质子",
    "中子",
    "电子",
    "电荷数",
    "质量数",
    "电子层",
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
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L34807"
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
