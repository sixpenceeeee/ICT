import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "lever",
  "sceneId": "lever",
  "title": "探究杠杆的平衡条件",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "简单机械与机械能",
  "access": "guest",
  "summary": "",
  "model": "理想杠杆 · 静力平衡",
  "goal": "改变挂点与钩码数量，找出使杠杆水平平衡的组合",
  "camera": [
    3.5,
    3.1,
    7.5
  ],
  "target": [
    0,
    1.65,
    0
  ],
  "defaults": {
    "leftCount": 2,
    "rightCount": 2,
    "leftHook": 3,
    "rightHook": 3
  },
  "fields": [
    {
      "key": "leftCount",
      "label": "左侧钩码",
      "min": 1,
      "max": 6,
      "step": 1,
      "unit": "个 × 50 g"
    },
    {
      "key": "leftHook",
      "label": "左挂点",
      "min": 1,
      "max": 6,
      "step": 1,
      "unit": "格 × 5 cm"
    },
    {
      "key": "rightCount",
      "label": "右侧钩码",
      "min": 1,
      "max": 6,
      "step": 1,
      "unit": "个 × 50 g"
    },
    {
      "key": "rightHook",
      "label": "右挂点",
      "min": 1,
      "max": 6,
      "step": 1,
      "unit": "格 × 5 cm"
    }
  ],
  "presets": [
    {
      "label": "等臂平衡",
      "values": {
        "leftCount": 2,
        "rightCount": 2,
        "leftHook": 3,
        "rightHook": 3
      }
    },
    {
      "label": "不等臂平衡",
      "values": {
        "leftCount": 3,
        "rightCount": 2,
        "leftHook": 2,
        "rightHook": 3
      }
    },
    {
      "label": "观察失衡",
      "values": {
        "leftCount": 3,
        "rightCount": 2,
        "leftHook": 4,
        "rightHook": 3
      }
    }
  ],
  "headers": [
    "左质量/g",
    "左力臂/cm",
    "右质量/g",
    "右力臂/cm",
    "左力矩/Nm",
    "右力矩/Nm",
    "状态"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "HookedWeights",
    "LeverBeam",
    "SupportBase",
    "LabelBadge",
    "LineArrow2D",
    "MetalBlock",
    "BoxBlock",
    "CylinderRod",
    "Polyline3D"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L48651"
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
