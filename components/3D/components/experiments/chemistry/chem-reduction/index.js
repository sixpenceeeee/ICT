import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "425ddaed770b",
  "sceneId": "chem-reduction",
  "title": "一氧化碳还原氧化铁",
  "subject": "chemistry",
  "subjectZh": "化学",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "金属与氧化还原",
  "access": "guest",
  "summary": "",
  "model": "CO 还原 Fe₂O₃ · 产物检验与尾气路径",
  "goal": "核对限量反应和质量守恒，并比较石灰水浑浊与过量 CO₂ 再溶解",
  "camera": [
    4.3,
    4.2,
    11.7
  ],
  "target": [
    0,
    2.15,
    0
  ],
  "defaults": {
    "mass": 1,
    "co": 20,
    "flow": 1,
    "heat": 1
  },
  "fields": [
    {
      "key": "mass",
      "label": "氧化铁初始质量",
      "min": 1,
      "max": 5,
      "step": 1,
      "unit": "g"
    },
    {
      "key": "co",
      "label": "本次 CO 总量",
      "min": 10,
      "max": 120,
      "step": 10,
      "unit": "mmol"
    },
    {
      "key": "flow",
      "label": "CO 供气",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 0,
          "label": "关闭"
        },
        {
          "value": 1,
          "label": "开启"
        }
      ]
    },
    {
      "key": "heat",
      "label": "反应管加热",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 0,
          "label": "不加热"
        },
        {
          "value": 1,
          "label": "加热"
        }
      ]
    }
  ],
  "presets": [
    {
      "label": "还原与浑浊",
      "values": {
        "mass": 1,
        "co": 20,
        "flow": 1,
        "heat": 1
      }
    },
    {
      "label": "CO 不足",
      "values": {
        "mass": 5,
        "co": 10,
        "flow": 1,
        "heat": 1
      }
    },
    {
      "label": "过量 CO₂",
      "values": {
        "mass": 5,
        "co": 120,
        "flow": 1,
        "heat": 1
      }
    },
    {
      "label": "未加热对照",
      "values": {
        "heat": 0
      }
    }
  ],
  "headers": [
    "Fe2O3初始/g",
    "CO总量/mmol",
    "供气",
    "加热",
    "演示进度/%",
    "Fe/g",
    "Fe2O3剩余/g",
    "CO2/mmol",
    "CO剩余/mmol",
    "CaCO3/mmol",
    "阶段"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "AlcoholLamp",
    "Flame",
    "GlassVessel",
    "GlassTube",
    "RubberStopper",
    "ReagentBottle",
    "ChemStand",
    "TestTubeClamp",
    "LiquidFill",
    "SolidHeap",
    "ParticleCloud",
    "LabBench",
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
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L34715"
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
