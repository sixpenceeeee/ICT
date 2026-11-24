import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "high-phys-hooke",
  "sceneId": "high-phys-hooke",
  "title": "探究弹簧弹力与形变量的关系",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "high",
  "stageZh": "高中",
  "topic": "相互作用",
  "access": "guest",
  "summary": "",
  "model": "弹簧测量架 · 挂载、零点与读数指针",
  "goal": "逐次加重，测量相对空载零点的伸长，比较同一弹簧的 F/x。",
  "camera": [
    2.15,
    4.35,
    8
  ],
  "target": [
    -0.15,
    2.03,
    0
  ],
  "defaults": {
    "mass": 175,
    "stiffness": 25
  },
  "fields": [
    {
      "key": "mass",
      "label": "挂载质量",
      "min": 0,
      "max": 350,
      "step": 25,
      "unit": "g"
    },
    {
      "key": "stiffness",
      "label": "弹簧劲度系数",
      "min": 20,
      "max": 55,
      "step": 5,
      "unit": "N/m"
    }
  ],
  "presets": [
    {
      "label": "空载对零",
      "values": {
        "mass": 0
      }
    },
    {
      "label": "100 g",
      "values": {
        "mass": 100
      }
    },
    {
      "label": "200 g",
      "values": {
        "mass": 200
      }
    }
  ],
  "headers": [
    "质量/g",
    "弹力/N",
    "伸长/cm",
    "F/x/(N/m)"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "InsulatedWire",
    "ScaleRuler",
    "BrassWeight",
    "LabBench",
    "PhysicsLabBench",
    "InstrumentSignPlate",
    "LabelBadge",
    "DraggableHandle",
    "OverlayPlot",
    "MetalBlock",
    "MachinedBlock",
    "CylinderRod"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L19920"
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
