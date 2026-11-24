import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "a67616adb2e0",
  "sceneId": "chem-peroxide-co2",
  "title": "过氧化钠吸收二氧化碳并放出氧气",
  "subject": "chemistry",
  "subjectZh": "化学",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "燃烧与化学反应",
  "access": "guest",
  "summary": "",
  "model": "Na₂O₂ / CO₂ · 吸收与放氧的计量",
  "goal": "改变固体和通入CO₂的量，区分生成氧气与出口混合气总体积",
  "camera": [
    4.6,
    4.6,
    13
  ],
  "target": [
    0,
    2.2,
    0
  ],
  "defaults": {
    "mass": 0.5,
    "co2": 100,
    "flow": 1,
    "test": 1
  },
  "fields": [
    {
      "key": "mass",
      "label": "Na₂O₂ 初始质量",
      "min": 0.25,
      "max": 1,
      "step": 0.25,
      "unit": "g"
    },
    {
      "key": "co2",
      "label": "通入干燥 CO₂ 总量",
      "min": 25,
      "max": 200,
      "step": 25,
      "unit": "mL"
    },
    {
      "key": "flow",
      "label": "CO₂ 供气",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 0,
          "label": "停止"
        },
        {
          "value": 1,
          "label": "通入"
        }
      ]
    },
    {
      "key": "test",
      "label": "完成后取样检验",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 0,
          "label": "不检验"
        },
        {
          "value": 1,
          "label": "检验"
        }
      ]
    }
  ],
  "presets": [
    {
      "label": "CO₂ 完全消耗",
      "values": {
        "mass": 0.5,
        "co2": 100,
        "flow": 1,
        "test": 1
      }
    },
    {
      "label": "CO₂ 过量",
      "values": {
        "mass": 0.25,
        "co2": 200
      }
    },
    {
      "label": "固体增加",
      "values": {
        "mass": 1,
        "co2": 100
      }
    },
    {
      "label": "不通气",
      "values": {
        "flow": 0
      }
    }
  ],
  "headers": [
    "Na2O2/g",
    "CO2输入/mL",
    "供气",
    "演示进度/%",
    "O2/mL",
    "出口CO2/mL",
    "出口总量/mL",
    "Na2CO3/g",
    "Na2O2剩/g",
    "取样检验",
    "阶段"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "Flame",
    "GlassVessel",
    "GraduatedSyringe",
    "GlassTube",
    "RubberStopper",
    "ReagentBottle",
    "ChemStand",
    "TestTubeClamp",
    "SolidHeap",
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
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L33289"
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
