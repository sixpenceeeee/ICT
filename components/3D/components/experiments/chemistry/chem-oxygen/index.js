import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "369ad62a6b8f",
  "sceneId": "chem-oxygen",
  "title": "高锰酸钾分解制取氧气",
  "subject": "chemistry",
  "subjectZh": "化学",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "空气与气体",
  "access": "guest",
  "summary": "",
  "model": "高锰酸钾受热分解 · 排水集气",
  "goal": "观察固体热分解、气泡和排水集气，核对产物质量与理论氧气体积",
  "camera": [
    4.2,
    4.4,
    10.7
  ],
  "target": [
    0,
    2.15,
    0
  ],
  "defaults": {
    "mass": 1,
    "heat": 1
  },
  "fields": [
    {
      "key": "mass",
      "label": "初始高锰酸钾",
      "min": 0.5,
      "max": 2,
      "step": 0.5,
      "unit": "g"
    },
    {
      "key": "heat",
      "label": "加热条件",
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
      "label": "1 g · 加热",
      "values": {
        "mass": 1,
        "heat": 1
      }
    },
    {
      "label": "质量加倍",
      "values": {
        "mass": 2,
        "heat": 1
      }
    },
    {
      "label": "少量原料",
      "values": {
        "mass": 0.5,
        "heat": 1
      }
    },
    {
      "label": "不加热对照",
      "values": {
        "heat": 0
      }
    }
  ],
  "headers": [
    "KMnO4初始/g",
    "加热",
    "演示进度/%",
    "KMnO4剩余/g",
    "K2MnO4/g",
    "MnO2/g",
    "O2/g",
    "O2/mL",
    "阶段"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "AlcoholLamp",
    "Flame",
    "GlassVessel",
    "GraduatedCylinder",
    "GlassTube",
    "RubberStopper",
    "ChemStand",
    "TestTubeClamp",
    "LiquidFill",
    "SolidHeap",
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
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L34541"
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
