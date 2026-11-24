import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "275ea02d52f3",
  "sceneId": "chem-carbon-sulfuric",
  "title": "碳与浓硫酸反应的产物检验",
  "subject": "chemistry",
  "subjectZh": "化学",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "金属与氧化还原",
  "access": "guest",
  "summary": "",
  "model": "碳与浓硫酸 · 热氧化与尾气",
  "goal": "比较酸浓度与加热条件，核对CO₂和SO₂的2:1计量及碳残留",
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
    "carbon": 0.06,
    "concentrated": 1,
    "heat": 1
  },
  "fields": [
    {
      "key": "carbon",
      "label": "碳初始质量",
      "min": 0.012,
      "max": 0.12,
      "step": 0.012,
      "unit": "g"
    },
    {
      "key": "concentrated",
      "label": "使用浓硫酸",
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
      "key": "heat",
      "label": "加热",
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
      "label": "浓酸并加热",
      "values": {
        "concentrated": 1,
        "heat": 1
      }
    },
    {
      "label": "稀酸对照",
      "values": {
        "concentrated": 0
      }
    },
    {
      "label": "不加热",
      "values": {
        "heat": 0
      }
    }
  ],
  "headers": [
    "碳初始质量/g",
    "使用浓硫酸",
    "加热",
    "演示进度/%",
    "C剩/g",
    "CO2/mol",
    "SO2/mol",
    "生成水/mol",
    "观察",
    "模型说明"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "AlcoholLamp",
    "Flame",
    "GlassVessel",
    "ConicalFlask",
    "GlassTube",
    "RubberStopper",
    "ReagentBottle",
    "ChemStand",
    "TestTubeClamp",
    "LiquidFill",
    "SolidHeap",
    "ParticleCloud",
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
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L30930"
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
