import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "9b2caa7c9178",
  "sceneId": "chem-hydrogen-water",
  "title": "制取氢气并用排水法收集",
  "subject": "chemistry",
  "subjectZh": "化学",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "空气与气体",
  "access": "guest",
  "summary": "",
  "model": "氢气排水收集 · 排空气与限量",
  "goal": "调节Zn与稀硫酸的量，核对产气上限和排水液位",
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
    "zinc": 0.195,
    "acid": 4,
    "purge": 1
  },
  "fields": [
    {
      "key": "zinc",
      "label": "锌初始质量",
      "min": 0.065,
      "max": 0.39,
      "step": 0.065,
      "unit": "g"
    },
    {
      "key": "acid",
      "label": "H₂SO₄初始量",
      "min": 1,
      "max": 8,
      "step": 1,
      "unit": "mmol"
    },
    {
      "key": "purge",
      "label": "已排尽初始空气",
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
      "label": "酸不足",
      "values": {
        "zinc": 0.39,
        "acid": 1,
        "purge": 1
      }
    },
    {
      "label": "锌不足",
      "values": {
        "zinc": 0.065,
        "acid": 8
      }
    },
    {
      "label": "未排空气",
      "values": {
        "purge": 0
      }
    },
    {
      "label": "最大产气",
      "values": {
        "zinc": 0.39,
        "acid": 8,
        "purge": 1
      }
    }
  ],
  "headers": [
    "锌初始质量/g",
    "H₂SO₄初始量/mmol",
    "已排尽初始空气",
    "演示进度/%",
    "理论H2干气/mL",
    "Zn剩/g",
    "H2SO4剩/mmol",
    "观察",
    "模型说明"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "GlassVessel",
    "ConicalFlask",
    "GraduatedCylinder",
    "GlassTube",
    "RubberStopper",
    "ReagentBottle",
    "ChemStand",
    "TestTubeClamp",
    "LiquidFill",
    "SolidReagentSample",
    "ParticleCloud",
    "LabBench",
    "ChemLabBench",
    "BottleLabel",
    "LabelBadge",
    "ActionButton",
    "MetalBlock",
    "CylinderRod",
    "DrainageGasCollector"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L31348"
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
