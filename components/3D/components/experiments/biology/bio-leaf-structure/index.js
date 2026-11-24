import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "686ff248a83d",
  "sceneId": "bio-leaf-structure",
  "title": "叶片结构",
  "subject": "biology",
  "subjectZh": "生物",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "植物器官与光合作用",
  "access": "guest",
  "summary": "",
  "model": "叶片横切 · 组织与结构功能",
  "goal": "点选组织并展开横切面，比较表皮、叶肉、叶脉与气孔的位置和作用",
  "camera": [
    6,
    5.3,
    10.5
  ],
  "target": [
    0.5,
    2.4,
    0
  ],
  "defaults": {
    "part": 0,
    "spread": 35
  },
  "fields": [
    {
      "key": "part",
      "label": "选择观察组织",
      "min": 0,
      "max": 5,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 0,
          "label": "完整横切面"
        },
        {
          "value": 1,
          "label": "上表皮"
        },
        {
          "value": 2,
          "label": "栅栏组织"
        },
        {
          "value": 3,
          "label": "海绵组织"
        },
        {
          "value": 4,
          "label": "叶脉"
        },
        {
          "value": 5,
          "label": "下表皮与气孔"
        }
      ]
    },
    {
      "key": "spread",
      "label": "层间展开",
      "min": 0,
      "max": 100,
      "step": 5,
      "unit": "%"
    }
  ],
  "presets": [
    {
      "label": "完整横切",
      "values": {
        "part": 0,
        "spread": 0
      }
    },
    {
      "label": "逐层展开",
      "values": {
        "part": 0,
        "spread": 65
      }
    },
    {
      "label": "叶肉对比",
      "values": {
        "part": 2,
        "spread": 35
      }
    },
    {
      "label": "观察气孔",
      "values": {
        "part": 5,
        "spread": 0
      }
    }
  ],
  "headers": [
    "观察组织",
    "展开量/%",
    "结构功能"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "BioSpecimenBench",
    "LabelBadge",
    "ActionButton",
    "CylinderRod",
    "Polyline3D",
    "BioLeafStructureModel"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L10978"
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
