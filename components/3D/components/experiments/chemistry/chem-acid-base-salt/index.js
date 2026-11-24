import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "9ff4d5e65666",
  "sceneId": "chem-acid-base-salt",
  "title": "比较酸、碱、盐的离子组成",
  "subject": "chemistry",
  "subjectZh": "化学",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "酸碱盐与离子检验",
  "access": "guest",
  "summary": "",
  "model": "酸碱盐组成 · 离子与分类",
  "goal": "比较酸、碱、盐的离子组成，并区分盐的类别和溶液酸碱性",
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
    "solute": 0,
    "view": 0
  },
  "fields": [
    {
      "key": "solute",
      "label": "所选物质",
      "min": 0,
      "max": 4,
      "step": 1,
      "unit": "",
      "options": [
        {
          "label": "HCl",
          "value": 0
        },
        {
          "label": "NaOH",
          "value": 1
        },
        {
          "label": "NaCl",
          "value": 2
        },
        {
          "label": "Na₂SO₄",
          "value": 3
        },
        {
          "label": "Na₂CO₃",
          "value": 4
        }
      ]
    },
    {
      "key": "view",
      "label": "显示层次",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "label": "溶液离子示意",
          "value": 0
        },
        {
          "label": "化学式单位组成",
          "value": 1
        }
      ]
    }
  ],
  "presets": [
    {
      "label": "酸 HCl",
      "values": {
        "solute": 0
      }
    },
    {
      "label": "碱 NaOH",
      "values": {
        "solute": 1
      }
    },
    {
      "label": "盐 NaCl",
      "values": {
        "solute": 2
      }
    },
    {
      "label": "碱性盐溶液",
      "values": {
        "solute": 4
      }
    }
  ],
  "headers": [
    "所选物质",
    "显示层次",
    "观察",
    "模型说明"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "GlassVessel",
    "ReactionBeaker",
    "ReagentBottle",
    "LiquidFill",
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
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L31455"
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
