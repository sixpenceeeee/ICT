// 独立 3D 仪器组件入口：细线几何/光线指示箭头 (line-arrow-2d)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { LineArrow2D } from "./component.js";

export const manifest = {
  "id": "line-arrow-2d",
  "exportName": "LineArrow2D",
  "zhName": "细线几何/光线指示箭头",
  "category": "common",
  "categoryZh": "实验台、标注与通用原语",
  "discipline": "common",
  "sourceSymbol": "de",
  "author": "extracted",
  "description": "用于光学光线反射、折射路径标示的纤细箭头组件",
  "defaults": {
    "from": [
      -0.8,
      0.5,
      0
    ],
    "to": [
      0.8,
      0.5,
      0
    ],
    "color": "#e6b965"
  },
  "propsSchema": [
    {
      "key": "from",
      "type": "vec3",
      "default": [
        -0.8,
        0.5,
        0
      ],
      "desc": "起点"
    },
    {
      "key": "to",
      "type": "vec3",
      "default": [
        0.8,
        0.5,
        0
      ],
      "desc": "终点"
    },
    {
      "key": "color",
      "type": "string",
      "default": "#e6b965",
      "desc": "线条色"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2,
    2.2,
    3.8
  ],
  "target": [
    0,
    1.15,
    0
  ],
  "usedInCount": 41,
  "usedInExperiments": [
    "resistance-motion",
    "maxwell-wheel",
    "inertia-card",
    "friction-measure",
    "friction-board",
    "friction-stack",
    "action-reaction",
    "shaped-vessels",
    "mirror-3d",
    "lever-equilibrium",
    "pulley-comparison",
    "pulley-block",
    "horizontal-fixed",
    "horizontal-moving",
    "piston-pump",
    "solenoid",
    "atmosphere",
    "inclined-plane",
    "pulley-efficiency",
    "lifting-work",
    "mirror",
    "prism",
    "buoyancy",
    "pulley",
    "friction",
    "pressure",
    "two-forces",
    "solid-pressure",
    "kinetic-energy",
    "lever",
    "high-phys-newton",
    "high-phys-momentum",
    "bio-dna-replication",
    "bio-pcr",
    "bio-red-cell",
    "chem-simple-distillation",
    "chem-distillation-apparatus",
    "chem-co2-fountain",
    "chem-hcl-fountain",
    "chem-zinc-fountain",
    "chem-co2-funnel"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(LineArrow2D, manifest, container, options);
}

export const Component = LineArrow2D;
export { LineArrow2D, Viewport3D };
export default LineArrow2D;
