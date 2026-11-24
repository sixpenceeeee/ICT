import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "d505810298be",
  "sceneId": "chem-naoh-aging",
  "title": "氢氧化钠变质的探究",
  "subject": "chemistry",
  "subjectZh": "化学",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "酸碱盐与离子检验",
  "access": "guest",
  "summary": "",
  "model": "NaOH变质 · 分样与除干扰",
  "goal": "分别检验碳酸根和剩余OH⁻，区分未变质、部分变质与全部变质",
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
    "aging": 1,
    "test": 2
  },
  "fields": [
    {
      "key": "aging",
      "label": "已知对照样品",
      "min": 0,
      "max": 2,
      "step": 1,
      "unit": "",
      "options": [
        {
          "label": "未变质",
          "value": 0
        },
        {
          "label": "部分变质",
          "value": 1
        },
        {
          "label": "全部变质",
          "value": 2
        }
      ]
    },
    {
      "key": "test",
      "label": "检验支路",
      "min": 0,
      "max": 2,
      "step": 1,
      "unit": "",
      "options": [
        {
          "label": "加足量稀盐酸",
          "value": 0
        },
        {
          "label": "加过量中性BaCl₂",
          "value": 1
        },
        {
          "label": "除碳酸根后检验上清液",
          "value": 2
        }
      ]
    }
  ],
  "presets": [
    {
      "label": "未变质",
      "values": {
        "aging": 0,
        "test": 2
      }
    },
    {
      "label": "部分变质",
      "values": {
        "aging": 1,
        "test": 2
      }
    },
    {
      "label": "全部变质",
      "values": {
        "aging": 2,
        "test": 2
      }
    },
    {
      "label": "加酸检验",
      "values": {
        "test": 0
      }
    }
  ],
  "headers": [
    "已知对照样品",
    "检验支路",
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
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L31048"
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
