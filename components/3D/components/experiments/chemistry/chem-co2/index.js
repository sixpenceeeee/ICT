import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "624c70e5f152",
  "sceneId": "chem-co2",
  "title": "二氧化碳的实验室制取与性质",
  "subject": "chemistry",
  "subjectZh": "化学",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "空气与气体",
  "access": "guest",
  "summary": "",
  "model": "CO₂ 制取 · 限量试剂与石灰水检验",
  "goal": "改变碳酸钙和酸的量，比较产气，并观察石灰水沉淀与过量气体再溶解",
  "camera": [
    4.2,
    4.6,
    11.9
  ],
  "target": [
    0,
    2.2,
    0
  ],
  "defaults": {
    "mass": 0.5,
    "acid": 15,
    "route": 0
  },
  "fields": [
    {
      "key": "mass",
      "label": "CaCO₃ 初始质量",
      "min": 0.25,
      "max": 1,
      "step": 0.25,
      "unit": "g"
    },
    {
      "key": "acid",
      "label": "HCl 初始物质的量",
      "min": 5,
      "max": 25,
      "step": 5,
      "unit": "mmol"
    },
    {
      "key": "route",
      "label": "气体去向",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 0,
          "label": "注射器收集"
        },
        {
          "value": 1,
          "label": "石灰水检验"
        }
      ]
    }
  ],
  "presets": [
    {
      "label": "收集气体",
      "values": {
        "mass": 0.5,
        "acid": 15,
        "route": 0
      }
    },
    {
      "label": "盐酸不足",
      "values": {
        "mass": 1,
        "acid": 5
      }
    },
    {
      "label": "石灰水检验",
      "values": {
        "mass": 0.25,
        "acid": 15,
        "route": 1
      }
    },
    {
      "label": "过量 CO₂",
      "values": {
        "mass": 1,
        "acid": 25,
        "route": 1
      }
    }
  ],
  "headers": [
    "CaCO3/g",
    "HCl/mmol",
    "去向",
    "演示进度/%",
    "生成CO2/mL",
    "CaCO3剩/g",
    "HCl剩/mmol",
    "检验沉淀/mmol",
    "阶段"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "GlassVessel",
    "ConicalFlask",
    "GraduatedSyringe",
    "DropperPipette",
    "GlassTube",
    "RubberStopper",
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
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L32927"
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
