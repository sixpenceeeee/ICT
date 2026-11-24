import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "a0b5e06076ee",
  "sceneId": "chem-fountain",
  "title": "氨气的溶解性与喷泉现象",
  "subject": "chemistry",
  "subjectZh": "化学",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "空气与气体",
  "access": "guest",
  "summary": "",
  "model": "氨气喷泉 · 溶解性与大气压",
  "goal": "比较氨气、氮气及漏气对照，观察起始注水与酚酞显色",
  "camera": [
    4.2,
    4.5,
    11.7
  ],
  "target": [
    0,
    2.7,
    0
  ],
  "defaults": {
    "gas": 0,
    "sealed": 1,
    "trigger": 1,
    "indicator": 1
  },
  "fields": [
    {
      "key": "gas",
      "label": "瓶内气体",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 0,
          "label": "氨气 NH₃"
        },
        {
          "value": 1,
          "label": "氮气 N₂ 对照"
        }
      ]
    },
    {
      "key": "sealed",
      "label": "装置气密性",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 0,
          "label": "漏气"
        },
        {
          "value": 1,
          "label": "密闭"
        }
      ]
    },
    {
      "key": "trigger",
      "label": "起始水滴",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 0,
          "label": "未注入"
        },
        {
          "value": 1,
          "label": "已注入"
        }
      ]
    },
    {
      "key": "indicator",
      "label": "水中酚酞",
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
    }
  ],
  "presets": [
    {
      "label": "氨气喷泉",
      "values": {
        "gas": 0,
        "sealed": 1,
        "trigger": 1,
        "indicator": 1
      }
    },
    {
      "label": "氮气对照",
      "values": {
        "gas": 1
      }
    },
    {
      "label": "漏气对照",
      "values": {
        "sealed": 0
      }
    },
    {
      "label": "无指示剂",
      "values": {
        "indicator": 0
      }
    }
  ],
  "headers": [
    "气体",
    "气密性",
    "起始水滴",
    "指示剂",
    "演示进度/%",
    "喷泉",
    "显色",
    "阶段"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "GlassVessel",
    "GasJar",
    "GlassTube",
    "RubberStopper",
    "ChemStand",
    "TestTubeClamp",
    "LiquidFill",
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
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L34941"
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
