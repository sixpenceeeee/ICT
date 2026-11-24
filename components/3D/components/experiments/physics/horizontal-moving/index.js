import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "horizontal-moving",
  "sceneId": "horizontal-moving",
  "title": "水平动滑轮的拉力与位移",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "简单机械与机械能",
  "access": "guest",
  "summary": "",
  "model": "水平动滑轮 · 两段绳牵引",
  "goal": "水平匀速拉动摩擦木块，检验自由端位移是木块位移的两倍、拉力是摩擦力的一半",
  "camera": [
    3.7,
    5.5,
    11.5
  ],
  "target": [
    0.6,
    1.4,
    0
  ],
  "defaults": {
    "mass": 600,
    "coefficient": 0.2,
    "distance": 15
  },
  "fields": [
    {
      "key": "mass",
      "label": "木块与配重总质量",
      "min": 300,
      "max": 1200,
      "step": 100,
      "unit": "g"
    },
    {
      "key": "coefficient",
      "label": "滑动摩擦因数",
      "min": 0.1,
      "max": 0.5,
      "step": 0.05,
      "unit": ""
    },
    {
      "key": "distance",
      "label": "木块向右位移",
      "min": 0,
      "max": 35,
      "step": 1,
      "unit": "cm"
    }
  ],
  "presets": [
    {
      "label": "标准取样",
      "values": {
        "mass": 600,
        "coefficient": 0.2,
        "distance": 15
      }
    },
    {
      "label": "载荷加倍",
      "values": {
        "mass": 1200,
        "coefficient": 0.2,
        "distance": 15
      }
    },
    {
      "label": "更粗糙表面",
      "values": {
        "mass": 600,
        "coefficient": 0.4,
        "distance": 15
      }
    },
    {
      "label": "位移加倍",
      "values": {
        "mass": 600,
        "coefficient": 0.2,
        "distance": 30
      }
    }
  ],
  "headers": [
    "木块与配重/g",
    "滑动摩擦因数",
    "木块位移/cm",
    "牵引绳段数",
    "滑动摩擦力/N",
    "自由端拉力/N",
    "自由端位移/cm",
    "输入功/J",
    "摩擦功/J"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "SpringDynamometer",
    "ScaleRuler",
    "BrassWeight",
    "Pulley",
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
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L42175"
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
