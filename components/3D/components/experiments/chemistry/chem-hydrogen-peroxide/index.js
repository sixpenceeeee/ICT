import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "52a6270659ee",
  "sceneId": "chem-hydrogen-peroxide",
  "title": "探究二氧化锰对过氧化氢分解的催化作用",
  "subject": "chemistry",
  "subjectZh": "化学",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "空气与气体",
  "access": "guest",
  "summary": "",
  "model": "H₂O₂分解 · 催化接触与计量",
  "goal": "改变溶液质量与质量分数，比较催化剂接触条件和完全分解的氧气上限",
  "camera": [
    4.2,
    4.5,
    11.9
  ],
  "target": [
    0,
    2.1,
    0
  ],
  "defaults": {
    "solution": 3,
    "percent": 3,
    "catalyst": 1,
    "contact": 1
  },
  "fields": [
    {
      "key": "solution",
      "label": "H₂O₂溶液质量",
      "min": 1,
      "max": 5,
      "step": 1,
      "unit": "g"
    },
    {
      "key": "percent",
      "label": "H₂O₂质量分数",
      "min": 1,
      "max": 6,
      "step": 1,
      "unit": "%"
    },
    {
      "key": "catalyst",
      "label": "MnO₂催化剂",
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
      "key": "contact",
      "label": "催化剂接触溶液",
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
      "label": "催化并接触",
      "values": {
        "solution": 3,
        "percent": 3,
        "catalyst": 1,
        "contact": 1
      }
    },
    {
      "label": "无催化对照",
      "values": {
        "catalyst": 0
      }
    },
    {
      "label": "催化剂分离",
      "values": {
        "catalyst": 1,
        "contact": 0
      }
    },
    {
      "label": "最大理论产气",
      "values": {
        "solution": 5,
        "percent": 6,
        "catalyst": 1,
        "contact": 1
      }
    }
  ],
  "headers": [
    "H₂O₂溶液质量/g",
    "H₂O₂质量分数/%",
    "MnO₂催化剂",
    "催化剂接触溶液",
    "演示进度/%",
    "初始H2O2/g",
    "完全分解O2上限/mL",
    "模型生成O2/mL",
    "模型剩H2O2/g",
    "模型生成水/g",
    "模型生成O2/g",
    "观察",
    "模型说明"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "GlassVessel",
    "ConicalFlask",
    "GraduatedSyringe",
    "GlassTube",
    "RubberStopper",
    "ReagentBottle",
    "ChemStand",
    "TestTubeClamp",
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
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L28657"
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
