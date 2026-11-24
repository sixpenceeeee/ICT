import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "e3008c3e9975",
  "sceneId": "chem-sulfuric-dilution",
  "title": "浓硫酸的稀释",
  "subject": "chemistry",
  "subjectZh": "化学",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "酸碱盐与离子检验",
  "access": "guest",
  "summary": "",
  "model": "浓硫酸稀释 · 顺序与搅拌",
  "goal": "比较加液顺序、速度和搅拌，观察局部积热与分散",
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
    "order": 0,
    "slow": 1,
    "stir": 1
  },
  "fields": [
    {
      "key": "order",
      "label": "加入顺序",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "label": "酸加入水",
          "value": 0
        },
        {
          "label": "水加入酸",
          "value": 1
        }
      ]
    },
    {
      "key": "slow",
      "label": "缓慢加入",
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
      "key": "stir",
      "label": "玻璃棒搅拌",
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
      "label": "酸入水并搅拌",
      "values": {
        "order": 0,
        "slow": 1,
        "stir": 1
      }
    },
    {
      "label": "错误顺序",
      "values": {
        "order": 1
      }
    },
    {
      "label": "加入过快",
      "values": {
        "order": 0,
        "slow": 0
      }
    },
    {
      "label": "未搅拌",
      "values": {
        "order": 0,
        "slow": 1,
        "stir": 0
      }
    }
  ],
  "headers": [
    "加入顺序",
    "缓慢加入",
    "玻璃棒搅拌",
    "演示进度/%",
    "观察",
    "模型说明"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "GlassVessel",
    "ReactionBeaker",
    "GlassTube",
    "ReagentBottle",
    "ChemStand",
    "TestTubeClamp",
    "LiquidFill",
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
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L31186"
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
