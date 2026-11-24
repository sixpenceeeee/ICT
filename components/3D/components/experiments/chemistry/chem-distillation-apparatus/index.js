import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "a41377fab21f",
  "sceneId": "chem-distillation-apparatus",
  "title": "蒸馏装置中的冷凝与测温",
  "subject": "chemistry",
  "subjectZh": "化学",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "水、溶液与结晶",
  "access": "guest",
  "summary": "",
  "model": "常用蒸馏 · 测温与冷凝器",
  "goal": "辨认蒸馏头、感温端、Liebig冷凝器及低进高出的冷却水通路",
  "camera": [
    3.7,
    4.8,
    14
  ],
  "target": [
    -0.8,
    2.1,
    0
  ],
  "defaults": {
    "water": 80,
    "salt": 2,
    "fraction": 20,
    "cool": 1,
    "heat": 1,
    "thermometer": 1
  },
  "fields": [
    {
      "key": "water",
      "label": "初始水质量",
      "min": 40,
      "max": 100,
      "step": 10,
      "unit": "g"
    },
    {
      "key": "salt",
      "label": "初始NaCl质量",
      "min": 1,
      "max": 4,
      "step": 1,
      "unit": "g"
    },
    {
      "key": "fraction",
      "label": "指定蒸出初始水比例",
      "min": 10,
      "max": 40,
      "step": 10,
      "unit": "%"
    },
    {
      "key": "cool",
      "label": "冷却装置工作",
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
      "key": "thermometer",
      "label": "温度计感温端位置",
      "min": 0,
      "max": 2,
      "step": 1,
      "unit": "",
      "options": [
        {
          "label": "浸入源液",
          "value": 0
        },
        {
          "label": "蒸气出口支管处",
          "value": 1
        },
        {
          "label": "高于蒸气通道",
          "value": 2
        }
      ]
    }
  ],
  "presets": [
    {
      "label": "正确接法",
      "values": {
        "cool": 1,
        "heat": 1,
        "thermometer": 1
      }
    },
    {
      "label": "感温端浸液",
      "values": {
        "thermometer": 0
      }
    },
    {
      "label": "感温端过高",
      "values": {
        "thermometer": 2
      }
    },
    {
      "label": "停冷却水对照",
      "values": {
        "cool": 0
      }
    },
    {
      "label": "最大转移",
      "values": {
        "water": 100,
        "salt": 4,
        "fraction": 40,
        "cool": 1,
        "heat": 1,
        "thermometer": 1
      }
    }
  ],
  "headers": [
    "初始水质量/g",
    "初始NaCl质量/g",
    "指定蒸出初始水比例/%",
    "冷却装置工作",
    "加热",
    "温度计感温端位置",
    "演示进度/%",
    "模型收集水/g",
    "模型剩水/g",
    "源瓶NaCl/g",
    "模型源液/g",
    "模型源液盐质量分数/%",
    "模型馏出NaCl/g",
    "观察",
    "模型说明"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "HotPlateHeater",
    "GlassVessel",
    "DistillationFlask",
    "GraduatedCylinder",
    "LiebigCondenser",
    "Thermometer",
    "GlassTube",
    "RubberStopper",
    "ChemStand",
    "TestTubeClamp",
    "LiquidFill",
    "ParticleCloud",
    "VaporStream",
    "LabBench",
    "ChemLabBench",
    "LabelBadge",
    "ActionButton",
    "LineArrow2D",
    "MetalBlock",
    "CylinderRod",
    "Polyline3D"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L28839"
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
