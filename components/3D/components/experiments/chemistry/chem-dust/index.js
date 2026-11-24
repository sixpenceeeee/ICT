import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "ecd245064cbf",
  "sceneId": "chem-dust",
  "title": "粉尘爆炸",
  "subject": "chemistry",
  "subjectZh": "化学",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "燃烧与化学反应",
  "access": "guest",
  "summary": "",
  "model": "粉尘分散与燃烧 · 罐体剖面定性演示",
  "goal": "分别改变分散、点火和空间受限条件，比较未燃烧、局部燃烧与闪燃",
  "camera": [
    4.2,
    4.4,
    10.7
  ],
  "target": [
    0,
    2.15,
    0
  ],
  "defaults": {
    "dispersed": 1,
    "ignition": 1,
    "closed": 1
  },
  "fields": [
    {
      "key": "dispersed",
      "label": "粉末状态",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 0,
          "label": "成堆"
        },
        {
          "value": 1,
          "label": "分散悬浮"
        }
      ]
    },
    {
      "key": "ignition",
      "label": "点火源",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 0,
          "label": "无"
        },
        {
          "value": 1,
          "label": "有"
        }
      ]
    },
    {
      "key": "closed",
      "label": "空间条件",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 0,
          "label": "开放"
        },
        {
          "value": 1,
          "label": "带盖受限"
        }
      ]
    }
  ],
  "presets": [
    {
      "label": "三条件具备",
      "values": {
        "dispersed": 1,
        "ignition": 1,
        "closed": 1
      }
    },
    {
      "label": "粉末成堆",
      "values": {
        "dispersed": 0
      }
    },
    {
      "label": "无点火源",
      "values": {
        "ignition": 0
      }
    },
    {
      "label": "开放闪燃",
      "values": {
        "closed": 0
      }
    }
  ],
  "headers": [
    "粉末状态",
    "点火源",
    "空间条件",
    "演示进度/%",
    "现象"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "Flame",
    "GlassTube",
    "SolidHeap",
    "ParticleCloud",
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
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L34674"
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
