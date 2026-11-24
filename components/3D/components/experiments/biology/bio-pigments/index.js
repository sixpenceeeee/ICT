import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "dbb8b55ecd87",
  "sceneId": "bio-pigments",
  "title": "绿叶中色素的提取和分离",
  "subject": "biology",
  "subjectZh": "生物",
  "stage": "high",
  "stageZh": "高中",
  "topic": "细胞结构与生命活动",
  "access": "guest",
  "summary": "",
  "model": "绿叶色素纸层析 · 分步条件观察",
  "goal": "操控给定阶段与对照条件，比较研磨与提取、点样与装置、展开与分离",
  "camera": [
    1.04,
    4.01,
    9.15
  ],
  "target": [
    0.05,
    2.23,
    0
  ],
  "defaults": {
    "stage": 0,
    "submerged": 0
  },
  "fields": [
    {
      "key": "stage",
      "label": "分步观察",
      "min": 0,
      "max": 2,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 0,
          "label": "研磨与提取"
        },
        {
          "value": 1,
          "label": "点样与装置"
        },
        {
          "value": 2,
          "label": "展开与分离"
        }
      ]
    },
    {
      "key": "submerged",
      "label": "起始线与液面",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 0,
          "label": "起始线高于液面"
        },
        {
          "value": 1,
          "label": "起始线被液面淹没"
        }
      ]
    }
  ],
  "presets": [
    {
      "label": "研磨与提取",
      "values": {
        "stage": 0
      }
    },
    {
      "label": "点样与装置",
      "values": {
        "stage": 1
      }
    },
    {
      "label": "展开与分离",
      "values": {
        "stage": 2
      }
    }
  ],
  "headers": [
    "分步观察",
    "起始线与液面",
    "当前观察",
    "条件与说明"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "GlassVessel",
    "DropperPipette",
    "ReagentBottle",
    "LiquidFill",
    "BioSpecimenBench",
    "BottleLabel",
    "LabelBadge",
    "CylinderRod",
    "Polyline3D",
    "BioVesselMesh",
    "ChromatographyJarSetup"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L21889"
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
