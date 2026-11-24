import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "pressure",
  "sceneId": "pressure",
  "title": "探究液体压强与哪些因素有关",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "压强与浮力",
  "access": "guest",
  "summary": "",
  "model": "液体压强 · 深度与密度",
  "goal": "移动探头，比较不同深度、密度和探头方向的读数",
  "camera": [
    4.2,
    4.1,
    8.6
  ],
  "target": [
    -0.4,
    1.9,
    0
  ],
  "defaults": {
    "depth": 20,
    "density": 1000,
    "orientation": 0
  },
  "fields": [
    {
      "key": "depth",
      "label": "探头距液面深度",
      "min": 0,
      "max": 40,
      "step": 1,
      "unit": "cm"
    },
    {
      "key": "density",
      "label": "液体密度",
      "min": 800,
      "max": 1300,
      "step": 50,
      "unit": "kg/m³"
    },
    {
      "key": "orientation",
      "label": "探头朝向",
      "min": 0,
      "max": 270,
      "step": 90,
      "unit": "°",
      "options": [
        {
          "value": 0,
          "label": "0°"
        },
        {
          "value": 90,
          "label": "90°"
        },
        {
          "value": 180,
          "label": "180°"
        },
        {
          "value": 270,
          "label": "270°"
        }
      ]
    }
  ],
  "presets": [
    {
      "label": "水中 10 cm",
      "values": {
        "depth": 10,
        "density": 1000,
        "orientation": 0
      }
    },
    {
      "label": "水中 30 cm",
      "values": {
        "depth": 30,
        "density": 1000,
        "orientation": 0
      }
    },
    {
      "label": "盐水 30 cm",
      "values": {
        "depth": 30,
        "density": 1200,
        "orientation": 0
      }
    },
    {
      "label": "同深度转向",
      "values": {
        "depth": 20,
        "density": 1000,
        "orientation": 90
      }
    }
  ],
  "headers": [
    "探头距液面深度/cm",
    "液体密度/kg/m³",
    "探头朝向/°",
    "液体表压/Pa"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "DCMeter",
    "ScaleRuler",
    "RetortStand",
    "GlassTank",
    "GlassSiphonTube",
    "LabBench",
    "LabelBadge",
    "ActionButton",
    "LineArrow2D",
    "MetalBlock",
    "CylinderRod",
    "Polyline3D",
    "UTubePressureProbe"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L48443"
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
