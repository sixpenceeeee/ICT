import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "fbfb41aa3461",
  "sceneId": "chem-water-smoke",
  "title": "水触发铝粉与碘的放热反应",
  "subject": "chemistry",
  "subjectZh": "化学",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "燃烧与化学反应",
  "access": "guest",
  "summary": "",
  "model": "铝与碘 · 水触发的放热反应",
  "goal": "对比缺少水、铝或碘的条件，区分碘蒸气和浅色烟雾",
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
    "water": 1,
    "aluminium": 1,
    "iodine": 1
  },
  "fields": [
    {
      "key": "water",
      "label": "起始水滴",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 0,
          "label": "不滴入"
        },
        {
          "value": 1,
          "label": "滴入"
        }
      ]
    },
    {
      "key": "aluminium",
      "label": "铝粉",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 0,
          "label": "无"
        },
        {
          "value": 1,
          "label": "有"
        }
      ]
    },
    {
      "key": "iodine",
      "label": "碘",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 0,
          "label": "无"
        },
        {
          "value": 1,
          "label": "有"
        }
      ]
    }
  ],
  "presets": [
    {
      "label": "完整条件",
      "values": {
        "water": 1,
        "aluminium": 1,
        "iodine": 1
      }
    },
    {
      "label": "不滴水",
      "values": {
        "water": 0
      }
    },
    {
      "label": "缺少铝",
      "values": {
        "aluminium": 0
      }
    },
    {
      "label": "缺少碘",
      "values": {
        "iodine": 0
      }
    }
  ],
  "headers": [
    "滴水",
    "铝",
    "碘",
    "演示进度/%",
    "现象"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "Flame",
    "GlassVessel",
    "DropperPipette",
    "ReagentBottle",
    "ChemStand",
    "TestTubeClamp",
    "WireGauzeRing",
    "SolidHeap",
    "GasDiffusionCloud",
    "LabBench",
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
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L32886"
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
