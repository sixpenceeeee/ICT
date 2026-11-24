import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "f49599cc2a0f",
  "sceneId": "chem-ammonia-preparation",
  "title": "制备氨气并检验其性质",
  "subject": "chemistry",
  "subjectZh": "化学",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "空气与气体",
  "access": "guest",
  "summary": "",
  "model": "制氨 · 加热、干燥与排空气",
  "goal": "辨认NH₄Cl/Ca(OH)₂制氨装置，比较湿润和干燥石蕊",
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
    "reagents": 1,
    "heat": 1,
    "dryer": 1,
    "wet": 1
  },
  "fields": [
    {
      "key": "reagents",
      "label": "NH₄Cl / Ca(OH)₂原料",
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
    },
    {
      "key": "dryer",
      "label": "CaO干燥管",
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
      "key": "wet",
      "label": "湿润红石蕊",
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
      "label": "加热制氨",
      "values": {
        "reagents": 1,
        "heat": 1,
        "dryer": 1,
        "wet": 1
      }
    },
    {
      "label": "不加热",
      "values": {
        "heat": 0
      }
    },
    {
      "label": "干石蕊",
      "values": {
        "wet": 0
      }
    },
    {
      "label": "不干燥气体",
      "values": {
        "dryer": 0
      }
    }
  ],
  "headers": [
    "NH₄Cl / Ca(OH)₂原料",
    "加热",
    "CaO干燥管",
    "湿润红石蕊",
    "演示进度/%",
    "观察",
    "模型说明"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "AlcoholLamp",
    "Flame",
    "GlassVessel",
    "GlassTube",
    "RubberStopper",
    "ChemStand",
    "TestTubeClamp",
    "LiquidFill",
    "SolidHeap",
    "SolidReagentSample",
    "LabBench",
    "ChemLabBench",
    "LabelBadge",
    "ActionButton",
    "MetalBlock",
    "CylinderRod"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L31120"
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
