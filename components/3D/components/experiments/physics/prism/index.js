import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "prism",
  "sceneId": "prism",
  "title": "观察光的色散",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "光与成像",
  "access": "guest",
  "summary": "",
  "model": "三棱镜 · 双界面折射",
  "goal": "让白光通过三棱镜，比较红光和紫光的偏折",
  "camera": [
    -1.5,
    4.3,
    11.5
  ],
  "target": [
    -0.65,
    1.65,
    0
  ],
  "defaults": {
    "incidence": 50,
    "glass": 0,
    "color": 0
  },
  "fields": [
    {
      "key": "incidence",
      "label": "入射角（相对法线）",
      "min": 42,
      "max": 60,
      "step": 1,
      "unit": "°"
    },
    {
      "key": "glass",
      "label": "玻璃种类",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "label": "普通玻璃",
          "value": 0
        },
        {
          "label": "高色散玻璃",
          "value": 1
        }
      ]
    },
    {
      "key": "color",
      "label": "入射光",
      "min": 0,
      "max": 7,
      "step": 1,
      "unit": "",
      "options": [
        {
          "label": "白光",
          "value": 0
        },
        {
          "label": "红",
          "value": 1
        },
        {
          "label": "橙",
          "value": 2
        },
        {
          "label": "黄",
          "value": 3
        },
        {
          "label": "绿",
          "value": 4
        },
        {
          "label": "青",
          "value": 5
        },
        {
          "label": "蓝",
          "value": 6
        },
        {
          "label": "紫",
          "value": 7
        }
      ]
    }
  ],
  "presets": [
    {
      "label": "白光色散",
      "values": {
        "incidence": 50,
        "glass": 0,
        "color": 0
      }
    },
    {
      "label": "高色散玻璃",
      "values": {
        "incidence": 50,
        "glass": 1,
        "color": 0
      }
    },
    {
      "label": "红光单色",
      "values": {
        "incidence": 50,
        "glass": 0,
        "color": 1
      }
    },
    {
      "label": "紫光单色",
      "values": {
        "incidence": 50,
        "glass": 0,
        "color": 7
      }
    }
  ],
  "headers": [
    "入射角（相对法线）/°",
    "玻璃种类",
    "入射光",
    "红光偏向角/°",
    "紫光偏向角/°"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "TriangularPrism",
    "LabBench",
    "LabelBadge",
    "ActionButton",
    "LineArrow2D",
    "MetalBlock",
    "CylinderRod",
    "Polyline3D",
    "LaserSourceBox",
    "OpticalScreen"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L48037"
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
