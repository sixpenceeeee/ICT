import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "65586d6e8ca4",
  "sceneId": "chem-golden-rain",
  "title": "碘化铅的溶解与冷却结晶",
  "subject": "chemistry",
  "subjectZh": "化学",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "水、溶液与结晶",
  "access": "guest",
  "summary": "",
  "model": "碘化铅 · 热溶冷析",
  "goal": "比较冷水沉淀、热水溶解和冷却结晶，区分物质总量与固体量",
  "camera": [
    4.2,
    4.4,
    10.7
  ],
  "target": [
    0,
    2.15,
    0
  ],
  "defaults": {
    "mass": 0.2,
    "volume": 100,
    "cycle": 2
  },
  "fields": [
    {
      "key": "mass",
      "label": "混合后 PbI₂ 总当量",
      "min": 0.1,
      "max": 0.3,
      "step": 0.05,
      "unit": "g"
    },
    {
      "key": "volume",
      "label": "混合后液体总体积",
      "min": 100,
      "max": 200,
      "step": 50,
      "unit": "mL"
    },
    {
      "key": "cycle",
      "label": "观察过程",
      "min": 0,
      "max": 2,
      "step": 1,
      "unit": "",
      "options": [
        {
          "value": 0,
          "label": "冷水混合"
        },
        {
          "value": 1,
          "label": "加热溶解"
        },
        {
          "value": 2,
          "label": "加热后冷却"
        }
      ]
    }
  ],
  "presets": [
    {
      "label": "热溶冷析",
      "values": {
        "mass": 0.2,
        "volume": 100,
        "cycle": 2
      }
    },
    {
      "label": "只看沉淀",
      "values": {
        "cycle": 0
      }
    },
    {
      "label": "热水溶解",
      "values": {
        "cycle": 1
      }
    },
    {
      "label": "加倍用水",
      "values": {
        "volume": 200,
        "cycle": 2
      }
    }
  ],
  "headers": [
    "PbI2总当量/g",
    "总液量/mL",
    "过程",
    "演示进度/%",
    "固体PbI2/g",
    "溶解PbI2当量/g",
    "阶段"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "GlassVessel",
    "GraduatedCylinder",
    "ReagentBottle",
    "LiquidFill",
    "SolidHeap",
    "ParticleCloud",
    "LabBench",
    "BottleLabel",
    "LabelBadge",
    "ActionButton",
    "MetalBlock",
    "CylinderRod"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L34765"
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
