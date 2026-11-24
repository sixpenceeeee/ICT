import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "lens",
  "sceneId": "lens",
  "title": "探究凸透镜成像的规律",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "光与成像",
  "access": "guest",
  "summary": "",
  "model": "凸透镜 · 近轴薄透镜模型",
  "goal": "移动蜡烛和光屏，观察五种物距下的成像规律",
  "camera": [
    -4.5,
    3.2,
    10.5
  ],
  "target": [
    0,
    1.65,
    0
  ],
  "defaults": {
    "object": 30,
    "screen": 30,
    "focal": 15
  },
  "fields": [
    {
      "key": "object",
      "label": "物距 u",
      "min": 5,
      "max": 60,
      "step": 1,
      "unit": "cm"
    },
    {
      "key": "screen",
      "label": "光屏到透镜",
      "min": 5,
      "max": 60,
      "step": 1,
      "unit": "cm"
    },
    {
      "key": "focal",
      "label": "焦距 f",
      "min": 8,
      "max": 15,
      "step": 1,
      "unit": "cm"
    }
  ],
  "presets": [
    {
      "label": "u > 2f",
      "values": {
        "object": 30,
        "focal": 10,
        "screen": 15
      }
    },
    {
      "label": "u = 2f",
      "values": {
        "object": 20,
        "focal": 10,
        "screen": 20
      }
    },
    {
      "label": "f < u < 2f",
      "values": {
        "object": 15,
        "focal": 10,
        "screen": 30
      }
    },
    {
      "label": "u = f",
      "values": {
        "object": 10,
        "focal": 10,
        "screen": 30
      }
    },
    {
      "label": "u < f",
      "values": {
        "object": 7,
        "focal": 10,
        "screen": 20
      }
    }
  ],
  "headers": [
    "物距/cm",
    "焦距/cm",
    "光屏/cm",
    "理论像距/cm",
    "放大率",
    "像的性质",
    "光屏"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "ConvexLens",
    "OpticalBench",
    "OpticalCandle",
    "OpticalFlame",
    "BrassOpticalStand",
    "LabelBadge",
    "Polyline3D",
    "OpticalScreen"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L48736"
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
