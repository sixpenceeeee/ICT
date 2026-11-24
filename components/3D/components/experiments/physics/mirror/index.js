import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "mirror",
  "sceneId": "mirror",
  "title": "探究平面镜成像的特点",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "光与成像",
  "access": "guest",
  "summary": "",
  "model": "平面镜 · 几何成像",
  "goal": "改变物距与物高，比较物与像的位置、大小和正倒",
  "camera": [
    -5,
    4.3,
    8
  ],
  "target": [
    -0.3,
    1.65,
    0
  ],
  "defaults": {
    "distance": 30,
    "height": 20
  },
  "fields": [
    {
      "key": "distance",
      "label": "物距",
      "min": 10,
      "max": 60,
      "step": 1,
      "unit": "cm"
    },
    {
      "key": "height",
      "label": "物高",
      "min": 10,
      "max": 25,
      "step": 1,
      "unit": "cm"
    }
  ],
  "presets": [
    {
      "label": "靠近镜面",
      "values": {
        "distance": 15,
        "height": 20
      }
    },
    {
      "label": "远离镜面",
      "values": {
        "distance": 50,
        "height": 20
      }
    },
    {
      "label": "改变物高",
      "values": {
        "distance": 30,
        "height": 10
      }
    }
  ],
  "headers": [
    "物距/cm",
    "物高/cm",
    "像距/cm",
    "像高/cm",
    "物像间距/cm",
    "性质"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "ScaleRuler",
    "PlaneMirror",
    "LabBench",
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
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L47982"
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
