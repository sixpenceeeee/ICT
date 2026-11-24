import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "friction-stack",
  "sceneId": "friction-stack",
  "title": "比较上下两个接触面的滑动摩擦力",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "运动与摩擦",
  "access": "guest",
  "summary": "",
  "model": "滑动摩擦力（三）· 两层接触面分离测量",
  "goal": "上木盒固定、下滑座匀速抽动，区分上界面摩擦与整组牵引力",
  "camera": [
    4.4,
    4.2,
    11
  ],
  "target": [
    0.4,
    1.35,
    0
  ],
  "defaults": {
    "topMass": 400,
    "bottomMass": 600,
    "topMu": 0.25,
    "baseMu": 0.2,
    "distance": 10
  },
  "fields": [
    {
      "key": "topMass",
      "label": "上木盒及配重",
      "min": 200,
      "max": 600,
      "step": 100,
      "unit": "g"
    },
    {
      "key": "bottomMass",
      "label": "下空心滑座及配重",
      "min": 300,
      "max": 1000,
      "step": 100,
      "unit": "g"
    },
    {
      "key": "topMu",
      "label": "上界面 μk（给定）",
      "min": 0.1,
      "max": 0.5,
      "step": 0.01,
      "unit": ""
    },
    {
      "key": "baseMu",
      "label": "底界面 μk（给定）",
      "min": 0.1,
      "max": 0.5,
      "step": 0.01,
      "unit": ""
    },
    {
      "key": "distance",
      "label": "下滑座向右行程",
      "min": 0,
      "max": 20,
      "step": 1,
      "unit": "cm"
    }
  ],
  "presets": [
    {
      "label": "两个界面",
      "values": {
        "topMass": 400,
        "bottomMass": 600,
        "topMu": 0.25,
        "baseMu": 0.2,
        "distance": 10
      }
    },
    {
      "label": "只改底界面",
      "values": {
        "topMass": 400,
        "bottomMass": 600,
        "topMu": 0.25,
        "baseMu": 0.4,
        "distance": 10
      }
    },
    {
      "label": "只改上界面",
      "values": {
        "topMass": 400,
        "bottomMass": 600,
        "topMu": 0.5,
        "baseMu": 0.2,
        "distance": 10
      }
    },
    {
      "label": "上层增重",
      "values": {
        "topMass": 600,
        "bottomMass": 600,
        "topMu": 0.25,
        "baseMu": 0.2,
        "distance": 10
      }
    }
  ],
  "headers": [
    "上质量/g",
    "下质量/g",
    "上μk",
    "底μk",
    "行程/cm",
    "上法向/N",
    "底法向/N",
    "上表/N",
    "右表/N",
    "上耗散/J",
    "底耗散/J"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "SpringDynamometer",
    "DynamometerHook",
    "ScaleRuler",
    "MetricRailScale",
    "BrassWeight",
    "StackedWeight",
    "LabBench",
    "BenchPad",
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
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L37756"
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
