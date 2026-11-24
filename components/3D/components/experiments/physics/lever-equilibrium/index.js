import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "lever-equilibrium",
  "sceneId": "lever-equilibrium",
  "title": "探究施力角度对杠杆平衡的影响",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "简单机械与机械能",
  "access": "guest",
  "summary": "",
  "model": "杠杆 · 施力角与垂直力臂",
  "goal": "区别支点到挂点的距离和真正力臂，比较不同施力角所需拉力",
  "camera": [
    4.2,
    4.1,
    10.7
  ],
  "target": [
    0.25,
    1.95,
    0
  ],
  "defaults": {
    "mass": 300,
    "loadArm": 10,
    "effortArm": 30,
    "angle": 90,
    "force": 0.981
  },
  "fields": [
    {
      "key": "mass",
      "label": "悬挂负载",
      "min": 100,
      "max": 500,
      "step": 50,
      "unit": "g"
    },
    {
      "key": "loadArm",
      "label": "负载力臂",
      "min": 5,
      "max": 20,
      "step": 1,
      "unit": "cm"
    },
    {
      "key": "effortArm",
      "label": "支点到施力点",
      "min": 15,
      "max": 30,
      "step": 1,
      "unit": "cm"
    },
    {
      "key": "angle",
      "label": "拉力与水平杆夹角",
      "min": 20,
      "max": 90,
      "step": 1,
      "unit": "°"
    },
    {
      "key": "force",
      "label": "设定拉力",
      "min": 0,
      "max": 20,
      "step": 0.001,
      "unit": "N"
    }
  ],
  "presets": [
    {
      "label": "垂直施力",
      "values": {
        "mass": 300,
        "loadArm": 10,
        "effortArm": 30,
        "angle": 90,
        "force": 0.981
      }
    },
    {
      "label": "30°平衡",
      "values": {
        "mass": 300,
        "loadArm": 10,
        "effortArm": 30,
        "angle": 30,
        "force": 1.962
      }
    },
    {
      "label": "拉力不变、角度变小",
      "values": {
        "mass": 300,
        "loadArm": 10,
        "effortArm": 30,
        "angle": 30,
        "force": 0.981
      }
    },
    {
      "label": "较短挂点",
      "values": {
        "mass": 300,
        "loadArm": 10,
        "effortArm": 15,
        "angle": 90,
        "force": 1.962
      }
    }
  ],
  "headers": [
    "负载/g",
    "负载力臂/cm",
    "施力点距/cm",
    "夹角/°",
    "拉力/N",
    "垂直力臂/cm",
    "负载矩/Nm",
    "拉力矩/Nm",
    "理论平衡拉力/N",
    "支点水平反力/N",
    "支点竖直反力/N",
    "定位夹矩/Nm",
    "匹配"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "SpringDynamometer",
    "ScaleRuler",
    "BrassWeight",
    "LabBench",
    "LabelBadge",
    "ActionButton",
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
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L41389"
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
