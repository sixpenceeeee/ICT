import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "mirror-3d",
  "sceneId": "mirror-3d",
  "title": "平面镜虚像的可见范围与观察位置",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "光与成像",
  "access": "guest",
  "summary": "",
  "model": "三维平面镜 · 有限镜面与眼位",
  "goal": "移动三维标志物和观察器，判断哪些标志点的光能经有限镜面进入眼睛",
  "camera": [
    -8.5,
    5.8,
    8
  ],
  "target": [
    -0.15,
    1.5,
    0
  ],
  "defaults": {
    "distance": 35,
    "objectZ": 0,
    "eyeDistance": 55,
    "eyeZ": 40,
    "eyeHeight": 40,
    "mirrorWidth": 40
  },
  "fields": [
    {
      "key": "distance",
      "label": "物体中心距镜面",
      "min": 20,
      "max": 40,
      "step": 1,
      "unit": "cm"
    },
    {
      "key": "objectZ",
      "label": "物体横向位置",
      "min": -20,
      "max": 20,
      "step": 1,
      "unit": "cm"
    },
    {
      "key": "eyeDistance",
      "label": "眼位距镜面",
      "min": 50,
      "max": 80,
      "step": 1,
      "unit": "cm"
    },
    {
      "key": "eyeZ",
      "label": "眼位横向位置",
      "min": -80,
      "max": 80,
      "step": 1,
      "unit": "cm"
    },
    {
      "key": "eyeHeight",
      "label": "眼位高于台面",
      "min": 20,
      "max": 65,
      "step": 1,
      "unit": "cm"
    },
    {
      "key": "mirrorWidth",
      "label": "镜面宽度",
      "min": 20,
      "max": 60,
      "step": 1,
      "unit": "cm"
    }
  ],
  "presets": [
    {
      "label": "正前方的遮挡",
      "values": {
        "distance": 35,
        "objectZ": 0,
        "eyeDistance": 55,
        "eyeZ": 0,
        "eyeHeight": 40,
        "mirrorWidth": 40
      }
    },
    {
      "label": "侧移看清五点",
      "values": {
        "distance": 35,
        "objectZ": 0,
        "eyeDistance": 55,
        "eyeZ": 20,
        "eyeHeight": 40,
        "mirrorWidth": 40
      }
    },
    {
      "label": "偏到镜面外侧",
      "values": {
        "distance": 35,
        "objectZ": 0,
        "eyeDistance": 55,
        "eyeZ": 80,
        "eyeHeight": 40,
        "mirrorWidth": 20
      }
    },
    {
      "label": "增大镜面",
      "values": {
        "distance": 35,
        "objectZ": 0,
        "eyeDistance": 55,
        "eyeZ": 60,
        "eyeHeight": 40,
        "mirrorWidth": 60
      }
    }
  ],
  "headers": [
    "物距/cm",
    "物体横向/cm",
    "眼距/cm",
    "眼横向/cm",
    "眼高/cm",
    "镜宽/cm",
    "可见亮点",
    "镜面外亮点",
    "被遮挡亮点",
    "亮点总数"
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
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L41313"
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
