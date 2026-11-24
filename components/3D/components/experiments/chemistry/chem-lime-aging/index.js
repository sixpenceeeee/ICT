import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "a0f22abd8d47",
  "sceneId": "chem-lime-aging",
  "title": "氢氧化钙变质的探究",
  "subject": "chemistry",
  "subjectZh": "化学",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "酸碱盐与离子检验",
  "access": "guest",
  "summary": "",
  "model": "熟石灰变质 · 新鲜对照与碳酸盐检验",
  "goal": "对预设碳酸化组成的干样加足量酸，用产气检验碳酸盐",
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
    "mass": 0.2,
    "carbonation": 50,
    "acid": 1
  },
  "fields": [
    {
      "key": "mass",
      "label": "各份初始 Ca(OH)₂ 当量",
      "min": 0.1,
      "max": 0.3,
      "step": 0.1,
      "unit": "g"
    },
    {
      "key": "carbonation",
      "label": "待检样品预设碳酸化程度",
      "min": 0,
      "max": 100,
      "step": 25,
      "unit": "%"
    },
    {
      "key": "acid",
      "label": "足量稀盐酸",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 0,
          "label": "不加"
        },
        {
          "value": 1,
          "label": "加入"
        }
      ]
    }
  ],
  "presets": [
    {
      "label": "部分碳酸化",
      "values": {
        "mass": 0.2,
        "carbonation": 50,
        "acid": 1
      }
    },
    {
      "label": "新鲜样品",
      "values": {
        "carbonation": 0
      }
    },
    {
      "label": "完全碳酸化",
      "values": {
        "carbonation": 100
      }
    },
    {
      "label": "仅看外观",
      "values": {
        "acid": 0
      }
    }
  ],
  "headers": [
    "初始熟石灰当量/g",
    "碳酸化/%",
    "足量酸",
    "演示进度/%",
    "CaCO3初始/g",
    "Ca(OH)2初始/g",
    "干样初始总质量/g",
    "CO2/mL",
    "阶段"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "GlassVessel",
    "ConicalFlask",
    "GraduatedSyringe",
    "GlassTube",
    "RubberStopper",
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
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L33206"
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
