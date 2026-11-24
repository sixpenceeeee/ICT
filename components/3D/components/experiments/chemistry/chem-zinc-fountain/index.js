import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "f2fb821f26ed",
  "sceneId": "chem-zinc-fountain",
  "title": "锌与稀硫酸反应形成压差喷泉",
  "subject": "chemistry",
  "subjectZh": "化学",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "金属与氧化还原",
  "access": "guest",
  "summary": "",
  "model": "Zn / 稀硫酸喷泉 · 产气正压",
  "goal": "与耗气减压喷泉比较，观察产气加压推动液体向外运动",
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
    "zinc": 1,
    "acid": 1,
    "sealed": 1
  },
  "fields": [
    {
      "key": "zinc",
      "label": "锌粒",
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
      "key": "acid",
      "label": "稀硫酸",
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
      "key": "sealed",
      "label": "反应瓶密封",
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
      "label": "完整条件",
      "values": {
        "zinc": 1,
        "acid": 1,
        "sealed": 1
      }
    },
    {
      "label": "缺锌",
      "values": {
        "zinc": 0
      }
    },
    {
      "label": "缺酸",
      "values": {
        "acid": 0
      }
    },
    {
      "label": "漏气",
      "values": {
        "sealed": 0
      }
    }
  ],
  "headers": [
    "锌粒",
    "稀硫酸",
    "反应瓶密封",
    "演示进度/%",
    "观察",
    "模型说明"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "GlassVessel",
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
    "LineArrow2D",
    "MetalBlock",
    "CylinderRod",
    "Polyline3D"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L31015"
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
