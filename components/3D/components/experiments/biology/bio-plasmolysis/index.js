import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "0fe9686da6c9",
  "sceneId": "bio-plasmolysis",
  "title": "观察洋葱表皮细胞的质壁分离与复原",
  "subject": "biology",
  "subjectZh": "生物",
  "stage": "high",
  "stageZh": "高中",
  "topic": "细胞结构与生命活动",
  "access": "guest",
  "summary": "",
  "model": "紫色洋葱鳞片叶表皮 · 分步条件观察",
  "goal": "操控给定阶段与对照条件，比较清水中的活细胞、适宜高渗蔗糖液、及时换清水",
  "camera": [
    0.73,
    3.64,
    8.16
  ],
  "target": [
    0.06,
    2.57,
    0
  ],
  "defaults": {
    "stage": 0,
    "alive": 1
  },
  "fields": [
    {
      "key": "stage",
      "label": "分步观察",
      "min": 0,
      "max": 2,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 0,
          "label": "清水中的活细胞"
        },
        {
          "value": 1,
          "label": "适宜高渗蔗糖液"
        },
        {
          "value": 2,
          "label": "及时换清水"
        }
      ]
    },
    {
      "key": "alive",
      "label": "细胞状态",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 0,
          "label": "已失活"
        },
        {
          "value": 1,
          "label": "仍存活 · 处理可逆"
        }
      ]
    }
  ],
  "presets": [
    {
      "label": "清水中的活细胞",
      "values": {
        "stage": 0
      }
    },
    {
      "label": "适宜高渗蔗糖液",
      "values": {
        "stage": 1
      }
    },
    {
      "label": "及时换清水",
      "values": {
        "stage": 2
      }
    }
  ],
  "headers": [
    "分步观察",
    "细胞状态",
    "当前观察",
    "条件与说明"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "BioSpecimenBench",
    "LabelBadge",
    "BioVesselMesh"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L21880"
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
