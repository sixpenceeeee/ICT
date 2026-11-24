import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "4454161abbe0",
  "sceneId": "chem-electrolysis",
  "title": "水的组成",
  "subject": "chemistry",
  "subjectZh": "化学",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "物质组成与微观结构",
  "access": "guest",
  "summary": "",
  "model": "电解水 · 法拉第电量与 2∶1 体积比",
  "goal": "识别电极对应气体，比较电流、实际电解时间与气体体积",
  "camera": [
    4.4,
    4.6,
    11.8
  ],
  "target": [
    0,
    2.6,
    0
  ],
  "defaults": {
    "current": 1,
    "seconds": 180,
    "connected": 1
  },
  "fields": [
    {
      "key": "current",
      "label": "电解电流",
      "min": 0.5,
      "max": 2,
      "step": 0.5,
      "unit": "A"
    },
    {
      "key": "seconds",
      "label": "实际电解时长",
      "min": 60,
      "max": 300,
      "step": 60,
      "unit": "s"
    },
    {
      "key": "connected",
      "label": "电路",
      "min": 0,
      "max": 1,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 0,
          "label": "断开"
        },
        {
          "value": 1,
          "label": "接通"
        }
      ]
    }
  ],
  "presets": [
    {
      "label": "1 A · 180 s",
      "values": {
        "current": 1,
        "seconds": 180,
        "connected": 1
      }
    },
    {
      "label": "电流加倍",
      "values": {
        "current": 2,
        "seconds": 180,
        "connected": 1
      }
    },
    {
      "label": "短时电解",
      "values": {
        "current": 1,
        "seconds": 60,
        "connected": 1
      }
    },
    {
      "label": "断路对照",
      "values": {
        "connected": 0
      }
    }
  ],
  "headers": [
    "I/A",
    "电路",
    "实际电解时间/s",
    "电荷/C",
    "H2/mL",
    "O2/mL",
    "理论体积比",
    "阶段"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "GlassVessel",
    "GraduatedCylinder",
    "GlassTube",
    "ChemStand",
    "TestTubeClamp",
    "LiquidFill",
    "ParticleCloud",
    "LabBench",
    "LabelBadge",
    "ActionButton",
    "MetalBlock",
    "CylinderRod"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L34627"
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
