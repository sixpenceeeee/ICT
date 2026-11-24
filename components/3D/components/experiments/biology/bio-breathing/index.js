import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "88d4bd68848d",
  "sceneId": "bio-breathing",
  "title": "模拟膈肌运动与肺通气",
  "subject": "biology",
  "subjectZh": "生物",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "人体结构与功能",
  "access": "guest",
  "summary": "",
  "model": "钟罩呼吸模型 · 容积变化与进排气",
  "goal": "拖动橡皮膜或下方拉环，比较下拉、上推及漏气、阻塞对照",
  "camera": [
    4.8,
    4.7,
    11.6
  ],
  "target": [
    0,
    3.15,
    0
  ],
  "defaults": {
    "pull": 0,
    "sealed": 1,
    "airway": 1
  },
  "fields": [
    {
      "key": "pull",
      "label": "膜中央位移（下拉为正）",
      "min": -100,
      "max": 100,
      "step": 5,
      "unit": "%行程"
    },
    {
      "key": "sealed",
      "label": "钟罩保持密封",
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
      "key": "airway",
      "label": "气管保持通畅",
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
      "label": "中位",
      "values": {
        "pull": 0,
        "sealed": 1,
        "airway": 1
      }
    },
    {
      "label": "下拉 → 吸气",
      "values": {
        "pull": 80,
        "sealed": 1,
        "airway": 1
      }
    },
    {
      "label": "上推 → 呼气",
      "values": {
        "pull": -80,
        "sealed": 1,
        "airway": 1
      }
    },
    {
      "label": "钟罩漏气",
      "values": {
        "pull": 80,
        "sealed": 0,
        "airway": 1
      }
    },
    {
      "label": "气管阻塞",
      "values": {
        "pull": 80,
        "sealed": 1,
        "airway": 0
      }
    }
  ],
  "headers": [
    "膜中央位移/%行程",
    "钟罩密封",
    "气管通畅",
    "观察",
    "模型边界"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "GlassTube",
    "RubberStopper",
    "LabBench",
    "LabelBadge",
    "ActionButton",
    "MetalBlock",
    "CylinderRod",
    "Polyline3D",
    "LungBellJarModel"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L11131"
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
