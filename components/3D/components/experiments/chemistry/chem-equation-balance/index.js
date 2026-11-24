import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "87df49012712",
  "sceneId": "chem-equation-balance",
  "title": "化学方程式的配平",
  "subject": "chemistry",
  "subjectZh": "化学",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "燃烧与化学反应",
  "access": "guest",
  "summary": "",
  "model": "方程式配平 · 化学式单位与原子守恒",
  "goal": "调整四种物质的系数，实时核对每种元素的原子数及最简整数比",
  "camera": [
    4.3,
    4.8,
    13
  ],
  "target": [
    0,
    2.5,
    0
  ],
  "defaults": {
    "reaction": 0,
    "a": 1,
    "b": 1,
    "c": 1,
    "d": 1
  },
  "fields": [
    {
      "key": "reaction",
      "label": "反应选择",
      "min": 0,
      "max": 3,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 0,
          "label": "甲烷燃烧"
        },
        {
          "value": 1,
          "label": "氧化铁还原"
        },
        {
          "value": 2,
          "label": "酸碱中和"
        },
        {
          "value": 3,
          "label": "锌与稀盐酸"
        }
      ]
    },
    {
      "key": "a",
      "label": "反应物 A 系数",
      "min": 1,
      "max": 6,
      "step": 1,
      "unit": ""
    },
    {
      "key": "b",
      "label": "反应物 B 系数",
      "min": 1,
      "max": 6,
      "step": 1,
      "unit": ""
    },
    {
      "key": "c",
      "label": "生成物 C 系数",
      "min": 1,
      "max": 6,
      "step": 1,
      "unit": ""
    },
    {
      "key": "d",
      "label": "生成物 D 系数",
      "min": 1,
      "max": 6,
      "step": 1,
      "unit": ""
    }
  ],
  "presets": [
    {
      "label": "尚未配平",
      "values": {
        "reaction": 0,
        "a": 1,
        "b": 1,
        "c": 1,
        "d": 1
      }
    },
    {
      "label": "甲烷最简比",
      "values": {
        "reaction": 0,
        "a": 1,
        "b": 2,
        "c": 1,
        "d": 2
      }
    },
    {
      "label": "甲烷二倍比",
      "values": {
        "reaction": 0,
        "a": 2,
        "b": 4,
        "c": 2,
        "d": 4
      }
    },
    {
      "label": "还原反应",
      "values": {
        "reaction": 1,
        "a": 1,
        "b": 3,
        "c": 2,
        "d": 3
      }
    }
  ],
  "headers": [
    "反应",
    "方程式",
    "A系数",
    "B系数",
    "C系数",
    "D系数",
    "原子守恒",
    "最简比",
    "逐元素左右数"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "LabBench",
    "LabelBadge",
    "ActionButton",
    "MetalBlock",
    "CylinderRod",
    "MoleculeBallCluster"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L33103"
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
