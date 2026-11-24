import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "49d2a6ab7831",
  "sceneId": "chem-sulfate-test",
  "title": "检验粗盐溶液中的硫酸根离子",
  "subject": "chemistry",
  "subjectZh": "化学",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "酸碱盐与离子检验",
  "access": "guest",
  "summary": "",
  "model": "粗盐硫酸根 · 酸化排除干扰",
  "goal": "对比硫酸盐、碳酸盐和NaCl样品，明确盐酸酸化的作用",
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
    "sample": 0,
    "acid": 1,
    "barium": 1
  },
  "fields": [
    {
      "key": "sample",
      "label": "已知对照样品",
      "min": 0,
      "max": 2,
      "step": 1,
      "unit": "",
      "options": [
        {
          "label": "NaCl + Na₂SO₄",
          "value": 0
        },
        {
          "label": "NaCl + Na₂CO₃",
          "value": 1
        },
        {
          "label": "纯NaCl",
          "value": 2
        }
      ]
    },
    {
      "key": "acid",
      "label": "先用稀HCl酸化",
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
      "key": "barium",
      "label": "再加BaCl₂",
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
      "label": "硫酸根阳性",
      "values": {
        "sample": 0,
        "acid": 1,
        "barium": 1
      }
    },
    {
      "label": "干扰已排除",
      "values": {
        "sample": 1,
        "acid": 1
      }
    },
    {
      "label": "未排干扰",
      "values": {
        "sample": 1,
        "acid": 0
      }
    },
    {
      "label": "NaCl空白",
      "values": {
        "sample": 2
      }
    }
  ],
  "headers": [
    "已知对照样品",
    "先用稀HCl酸化",
    "再加BaCl₂",
    "演示进度/%",
    "观察",
    "模型说明"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "GlassVessel",
    "DropperPipette",
    "ReagentBottle",
    "LiquidFill",
    "SolidHeap",
    "ParticleCloud",
    "LabBench",
    "ChemLabBench",
    "PorcelainBase",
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
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L31085"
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
