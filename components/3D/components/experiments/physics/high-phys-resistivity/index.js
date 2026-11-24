import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "high-phys-resistivity",
  "sceneId": "high-phys-resistivity",
  "title": "测量金属丝的电阻率",
  "subject": "physics",
  "subjectZh": "物理",
  "stage": "high",
  "stageZh": "高中",
  "topic": "直流电路",
  "access": "guest",
  "summary": "",
  "model": "伏安法测量台 · 滑动触点与千分尺",
  "goal": "用电流和端电压求电阻，再结合有效长度和直径计算材料电阻率。",
  "camera": [
    0.1,
    5.4,
    10.15
  ],
  "target": [
    0,
    1.05,
    0.02
  ],
  "defaults": {
    "material": 0,
    "length": 56,
    "diameter": 0.38,
    "current": 70
  },
  "fields": [
    {
      "key": "material",
      "label": "待测材料",
      "min": 0,
      "max": 2,
      "step": 1,
      "unit": "",
      "options": [
        {
          "label": "镍铬合金（示例）",
          "value": 0
        },
        {
          "label": "康铜（示例）",
          "value": 1
        },
        {
          "label": "不锈钢（示例）",
          "value": 2
        }
      ]
    },
    {
      "key": "length",
      "label": "两触点间距",
      "min": 20,
      "max": 80,
      "step": 1,
      "unit": "cm"
    },
    {
      "key": "diameter",
      "label": "金属丝直径",
      "min": 0.25,
      "max": 0.65,
      "step": 0.01,
      "unit": "mm"
    },
    {
      "key": "current",
      "label": "试验电流",
      "min": 30,
      "max": 100,
      "step": 5,
      "unit": "mA"
    }
  ],
  "presets": [
    {
      "label": "短试样",
      "values": {
        "length": 30
      }
    },
    {
      "label": "长试样",
      "values": {
        "length": 70
      }
    },
    {
      "label": "较细试样",
      "values": {
        "diameter": 0.27
      }
    }
  ],
  "headers": [
    "材料",
    "有效长度/cm",
    "直径/mm",
    "电流/mA",
    "电压/V",
    "电阻/Ω",
    "电阻率/(10⁻⁶ Ω·m)"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "CompactVoltmeter",
    "CompactAmmeter",
    "DCSourceBox",
    "Micrometer",
    "ResistanceWirePost",
    "InsulatedWire",
    "BindingPost",
    "ScaleRuler",
    "SupportBracket",
    "KnobWheel",
    "LabBench",
    "PhysicsLabBench",
    "InstrumentSignPlate",
    "LabelBadge",
    "DraggableHandle",
    "OverlayPlot",
    "MetalBlock",
    "MachinedBlock",
    "CylinderRod",
    "MetalCylinder"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L20288"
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
