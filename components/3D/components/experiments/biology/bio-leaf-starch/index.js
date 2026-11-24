import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "d0390bb7e7ae",
  "sceneId": "bio-leaf-starch",
  "title": "绿叶在光下制造有机物",
  "subject": "biology",
  "subjectZh": "生物",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "植物器官与光合作用",
  "access": "guest",
  "summary": "",
  "model": "绿叶淀粉检验 · 遮光与见光对照",
  "goal": "比较同一片叶的原遮光区与见光区，观察暗处理、脱色和碘液各自的作用",
  "camera": [
    4.5,
    6.5,
    12.2
  ],
  "target": [
    0,
    2.1,
    0
  ],
  "defaults": {
    "dark": 1,
    "light": 1,
    "cover": 40,
    "alcohol": 1,
    "iodine": 1
  },
  "fields": [
    {
      "key": "dark",
      "label": "已充分暗处理",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 1,
          "label": "是"
        },
        {
          "value": 0,
          "label": "否"
        }
      ]
    },
    {
      "key": "light",
      "label": "随后充分照光",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 1,
          "label": "是"
        },
        {
          "value": 0,
          "label": "否"
        }
      ]
    },
    {
      "key": "cover",
      "label": "两面遮光带宽度",
      "min": 20,
      "max": 60,
      "step": 10,
      "unit": "%（叶长）"
    },
    {
      "key": "alcohol",
      "label": "酒精水浴充分脱色",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 1,
          "label": "是"
        },
        {
          "value": 0,
          "label": "否"
        }
      ]
    },
    {
      "key": "iodine",
      "label": "滴加碘液",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 1,
          "label": "是"
        },
        {
          "value": 0,
          "label": "否"
        }
      ]
    }
  ],
  "presets": [
    {
      "label": "标准见光 / 遮光对照",
      "values": {
        "dark": 1,
        "light": 1,
        "cover": 40,
        "alcohol": 1,
        "iodine": 1
      }
    },
    {
      "label": "不照光",
      "values": {
        "dark": 1,
        "light": 0,
        "alcohol": 1,
        "iodine": 1
      }
    },
    {
      "label": "不暗处理",
      "values": {
        "dark": 0
      }
    },
    {
      "label": "不脱色",
      "values": {
        "dark": 1,
        "light": 1,
        "alcohol": 0
      }
    },
    {
      "label": "不加碘液",
      "values": {
        "dark": 1,
        "light": 1,
        "alcohol": 1,
        "iodine": 0
      }
    }
  ],
  "headers": [
    "暗处理",
    "照光",
    "遮光宽度/%叶长",
    "脱色",
    "碘液",
    "演示进度/%",
    "原未遮光区淀粉状态",
    "原遮光区淀粉状态",
    "观察"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "HotPlateHeater",
    "GlassVessel",
    "ReactionBeaker",
    "DropperPipette",
    "ReagentBottle",
    "ChemStand",
    "TestTubeClamp",
    "LiquidFill",
    "LabBench",
    "BottleLabel",
    "LabelBadge",
    "ActionButton",
    "MetalBlock",
    "CylinderRod",
    "Polyline3D",
    "StainedLeafSpecimen"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L11052"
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
