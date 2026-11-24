import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "balance",
  "sceneId": "balance",
  "title": "用托盘天平测量物体的质量",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "质量、弹力与平衡",
  "access": "guest",
  "summary": "",
  "model": "托盘天平 · 等臂平衡",
  "goal": "调整砝码和游码，使天平平衡，读出物体质量",
  "camera": [
    3.2,
    3.5,
    7.5
  ],
  "target": [
    -0.4,
    1.7,
    0
  ],
  "defaults": {
    "mass": 137,
    "weights": 100,
    "rider": 0
  },
  "fields": [
    {
      "key": "mass",
      "label": "待测物体质量",
      "min": 50,
      "max": 300,
      "step": 1,
      "unit": "g"
    },
    {
      "key": "weights",
      "label": "右盘砝码总质量",
      "min": 0,
      "max": 300,
      "step": 5,
      "unit": "g"
    },
    {
      "key": "rider",
      "label": "游码示值",
      "min": 0,
      "max": 5,
      "step": 0.1,
      "unit": "g"
    }
  ],
  "presets": [
    {
      "label": "测量 137 g",
      "values": {
        "mass": 137,
        "weights": 100,
        "rider": 0
      }
    },
    {
      "label": "平衡示例",
      "values": {
        "mass": 137,
        "weights": 135,
        "rider": 2
      }
    },
    {
      "label": "测量 253 g",
      "values": {
        "mass": 253,
        "weights": 200,
        "rider": 0
      }
    }
  ],
  "headers": [
    "待测物体质量/g",
    "右盘砝码总质量/g",
    "游码示值/g",
    "砝码加游码/g",
    "是否平衡"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "PanBalance",
    "BalanceDialScale",
    "BrassWeight",
    "LabBench",
    "LabelBadge",
    "ActionButton",
    "MetalBlock",
    "BoxBlock",
    "CylinderRod"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L48219"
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
