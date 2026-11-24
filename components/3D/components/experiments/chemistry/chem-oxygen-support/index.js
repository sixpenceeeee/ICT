import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "dd1ea554925f",
  "sceneId": "chem-oxygen-support",
  "title": "氧气的助燃性",
  "subject": "chemistry",
  "subjectZh": "化学",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "空气与气体",
  "access": "guest",
  "summary": "",
  "model": "氧气助燃 · 木条初态与检验",
  "goal": "比较冷木条、带火星木条和已燃木条，认识助燃与可燃的区别",
  "camera": [
    4.2,
    4.5,
    11.9
  ],
  "target": [
    0,
    2.1,
    0
  ],
  "defaults": {
    "gas": 1,
    "splint": 1,
    "insert": 1
  },
  "fields": [
    {
      "key": "gas",
      "label": "瓶内气体",
      "min": 0,
      "max": 2,
      "step": 1,
      "unit": "",
      "options": [
        {
          "label": "空气",
          "value": 0
        },
        {
          "label": "氧气",
          "value": 1
        },
        {
          "label": "二氧化碳",
          "value": 2
        }
      ]
    },
    {
      "key": "splint",
      "label": "木条初态",
      "min": 0,
      "max": 2,
      "step": 1,
      "unit": "",
      "options": [
        {
          "label": "冷木条",
          "value": 0
        },
        {
          "label": "带火星木条",
          "value": 1
        },
        {
          "label": "已燃木条",
          "value": 2
        }
      ]
    },
    {
      "key": "insert",
      "label": "进入瓶内",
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
    }
  ],
  "presets": [
    {
      "label": "氧气中复燃",
      "values": {
        "gas": 1,
        "splint": 1,
        "insert": 1
      }
    },
    {
      "label": "空气对照",
      "values": {
        "gas": 0
      }
    },
    {
      "label": "冷木条不自燃",
      "values": {
        "gas": 1,
        "splint": 0
      }
    },
    {
      "label": "CO₂中熄灭",
      "values": {
        "gas": 2,
        "splint": 2
      }
    },
    {
      "label": "留在瓶口",
      "values": {
        "gas": 1,
        "splint": 1,
        "insert": 0
      }
    }
  ],
  "headers": [
    "瓶内气体",
    "木条初态",
    "进入瓶内",
    "演示进度/%",
    "是否复燃",
    "是否仍燃烧",
    "是否熄灭",
    "观察",
    "模型说明"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "Flame",
    "GlassVessel",
    "ReagentBottle",
    "ChemStand",
    "TestTubeClamp",
    "LabBench",
    "ChemLabBench",
    "BottleLabel",
    "LabelBadge",
    "ActionButton",
    "MetalBlock",
    "CylinderRod"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L28700"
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
