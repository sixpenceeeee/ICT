import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "a9ed916848ae",
  "sceneId": "chem-barium-neutralization",
  "title": "硫酸与氢氧化钡反应中的中和与沉淀",
  "subject": "chemistry",
  "subjectZh": "化学",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "酸碱盐与离子检验",
  "access": "guest",
  "summary": "",
  "model": "Ba(OH)₂ / H₂SO₄ · 离子去向",
  "goal": "沿滴加进程观察沉淀、中和以及等当点前后的剩余离子",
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
    "base": 1,
    "acid": 1
  },
  "fields": [
    {
      "key": "base",
      "label": "初始Ba(OH)₂",
      "min": 0.5,
      "max": 2,
      "step": 0.5,
      "unit": "mmol"
    },
    {
      "key": "acid",
      "label": "总滴入H₂SO₄",
      "min": 0,
      "max": 4,
      "step": 0.5,
      "unit": "mmol"
    }
  ],
  "presets": [
    {
      "label": "碱过量",
      "values": {
        "base": 1,
        "acid": 0.5
      }
    },
    {
      "label": "等当点",
      "values": {
        "base": 1,
        "acid": 1
      }
    },
    {
      "label": "酸过量",
      "values": {
        "base": 1,
        "acid": 2
      }
    }
  ],
  "headers": [
    "初始Ba(OH)₂/mmol",
    "总滴入H₂SO₄/mmol",
    "演示进度/%",
    "BaSO4/g",
    "Ba2+/mmol",
    "SO4/mmol",
    "H+/mmol",
    "OH-/mmol",
    "生成水/mmol",
    "观察",
    "模型说明"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "GlassVessel",
    "ReactionBeaker",
    "GraduatedCylinder",
    "GlassTube",
    "ChemStand",
    "TestTubeClamp",
    "LiquidFill",
    "SolidHeap",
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
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L30958"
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
