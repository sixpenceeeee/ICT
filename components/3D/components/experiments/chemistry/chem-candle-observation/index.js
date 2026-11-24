import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "95ababd99ebd",
  "sceneId": "chem-candle-observation",
  "title": "观察与描述蜡烛及其燃烧",
  "subject": "chemistry",
  "subjectZh": "化学",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "燃烧与化学反应",
  "access": "guest",
  "summary": "",
  "model": "蜡烛燃烧 · 水滴、炭黑与白烟",
  "goal": "切换玻璃片接触位置，区分燃烧产物、炭黑和冷凝蜡烟",
  "camera": [
    4.4,
    4.7,
    12.8
  ],
  "target": [
    0,
    2.15,
    0
  ],
  "defaults": {
    "lit": 1,
    "test": 0
  },
  "fields": [
    {
      "key": "lit",
      "label": "点燃蜡烛",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "label": "无 / 否",
          "value": 0
        },
        {
          "label": "有 / 是",
          "value": 1
        }
      ]
    },
    {
      "key": "test",
      "label": "观察方法",
      "min": 0,
      "max": 2,
      "step": 1,
      "unit": "",
      "options": [
        {
          "label": "冷玻璃片置于焰上",
          "value": 0
        },
        {
          "label": "玻璃片伸入内焰",
          "value": 1
        },
        {
          "label": "观察熄灭后白烟",
          "value": 2
        }
      ]
    }
  ],
  "presets": [
    {
      "label": "观察水滴",
      "values": {
        "lit": 1,
        "test": 0
      }
    },
    {
      "label": "观察炭黑",
      "values": {
        "lit": 1,
        "test": 1
      }
    },
    {
      "label": "观察白烟",
      "values": {
        "lit": 1,
        "test": 2
      }
    },
    {
      "label": "未点燃",
      "values": {
        "lit": 0
      }
    }
  ],
  "headers": [
    "点燃蜡烛",
    "观察方法",
    "演示进度/%",
    "观察",
    "模型说明"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "Flame",
    "ChemStand",
    "TestTubeClamp",
    "GasDiffusionCloud",
    "LabBench",
    "ChemLabBench",
    "LabelBadge",
    "ActionButton",
    "MetalBlock",
    "CylinderRod"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L31421"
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
