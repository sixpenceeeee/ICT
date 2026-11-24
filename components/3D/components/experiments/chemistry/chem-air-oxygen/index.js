import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "c43376b8d8ac",
  "sceneId": "chem-air-oxygen",
  "title": "测定空气中氧气的含量",
  "subject": "chemistry",
  "subjectZh": "化学",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "空气与气体",
  "access": "guest",
  "summary": "",
  "model": "密闭空气耗氧 · 冷却后等压读数",
  "goal": "比较红磷足量、不足量与漏气对照，确认体积法的适用条件",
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
    "volume": 500,
    "phosphorus": 0.2,
    "sealed": 1
  },
  "fields": [
    {
      "key": "volume",
      "label": "初始空气体积",
      "min": 300,
      "max": 600,
      "step": 100,
      "unit": "mL"
    },
    {
      "key": "phosphorus",
      "label": "红磷初始质量",
      "min": 0.05,
      "max": 0.3,
      "step": 0.05,
      "unit": "g"
    },
    {
      "key": "sealed",
      "label": "气密性",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 0,
          "label": "漏气对照"
        },
        {
          "value": 1,
          "label": "密闭"
        }
      ]
    }
  ],
  "presets": [
    {
      "label": "密闭且足量",
      "values": {
        "volume": 500,
        "phosphorus": 0.2,
        "sealed": 1
      }
    },
    {
      "label": "红磷不足",
      "values": {
        "phosphorus": 0.05,
        "sealed": 1
      }
    },
    {
      "label": "漏气对照",
      "values": {
        "sealed": 0
      }
    },
    {
      "label": "较大初体积",
      "values": {
        "volume": 600,
        "phosphorus": 0.3,
        "sealed": 1
      }
    }
  ],
  "headers": [
    "空气初始/mL",
    "红磷/g",
    "气密性",
    "演示进度/%",
    "进水/mL",
    "读得氧气体积分数/%",
    "红磷是否足量",
    "阶段"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "Flame",
    "GlassVessel",
    "GraduatedCylinder",
    "GlassTube",
    "RubberStopper",
    "LiquidFill",
    "SolidHeap",
    "ParticleCloud",
    "LabBench",
    "PorcelainBase",
    "LabelBadge",
    "ActionButton",
    "MetalBlock",
    "CylinderRod"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L34897"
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
