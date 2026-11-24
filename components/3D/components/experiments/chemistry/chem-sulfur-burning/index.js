import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "bd2ef80fe9ce",
  "sceneId": "chem-sulfur-burning",
  "title": "硫分别在空气和氧气中燃烧",
  "subject": "chemistry",
  "subjectZh": "化学",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "空气与气体",
  "access": "guest",
  "summary": "",
  "model": "硫燃烧 · 火焰与无色SO₂",
  "goal": "比较空气和氧气中火焰的颜色及强弱，辨认产物而非把火焰当有色气体",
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
    "gas": 1,
    "ignite": 1
  },
  "fields": [
    {
      "key": "gas",
      "label": "瓶内气氛",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "label": "空气",
          "value": 0
        },
        {
          "label": "氧气",
          "value": 1
        }
      ]
    },
    {
      "key": "ignite",
      "label": "已引燃硫",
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
      "label": "氧气中",
      "values": {
        "gas": 1,
        "ignite": 1
      }
    },
    {
      "label": "空气中",
      "values": {
        "gas": 0
      }
    },
    {
      "label": "未引燃",
      "values": {
        "ignite": 0
      }
    }
  ],
  "headers": [
    "瓶内气氛",
    "已引燃硫",
    "演示进度/%",
    "观察",
    "模型说明"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "GlassVessel",
    "ReagentBottle",
    "ChemStand",
    "TestTubeClamp",
    "LiquidFill",
    "SolidReagentSample",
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
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L31523"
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
