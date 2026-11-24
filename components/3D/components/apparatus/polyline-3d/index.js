// 独立 3D 仪器组件入口：3D 空间折线 / 悬绳 (polyline-3d)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { Polyline3D } from "./component.js";

export const manifest = {
  "id": "polyline-3d",
  "exportName": "Polyline3D",
  "zhName": "3D 空间折线 / 悬绳",
  "category": "common",
  "categoryZh": "实验台、标注与通用原语",
  "discipline": "common",
  "sourceSymbol": "q",
  "author": "extracted",
  "description": "用于光线路径、绳索、磁感线与参考虚线的三维折线组件",
  "defaults": {
    "points": [
      [
        -0.8,
        0.2,
        0.2
      ],
      [
        -0.2,
        0.65,
        -0.15
      ],
      [
        0.4,
        0.35,
        0.15
      ],
      [
        0.85,
        0.75,
        0
      ]
    ],
    "color": "#ffcf65",
    "lineWidth": 2.5
  },
  "propsSchema": [
    {
      "key": "points",
      "type": "vec3[]",
      "default": [
        [
          -0.8,
          0.2,
          0
        ],
        [
          0.85,
          0.75,
          0
        ]
      ],
      "desc": "折线顶点序列"
    },
    {
      "key": "color",
      "type": "string",
      "default": "#ffcf65",
      "desc": "线条颜色"
    },
    {
      "key": "lineWidth",
      "type": "number",
      "default": 2.5,
      "desc": "线宽"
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
  "usedInCount": 81,
  "usedInExperiments": [
    "bio-leaf-structure",
    "bio-leaf-starch",
    "bio-breathing",
    "chem-iron-burn",
    "resistance-motion",
    "maxwell-wheel",
    "galileo-incline",
    "inertia-card",
    "inertia-cart",
    "friction-measure",
    "friction-board",
    "friction-stack",
    "rolling-friction",
    "action-reaction",
    "pulley-work",
    "prism-pressure",
    "stacked-pressure",
    "equal-force-cut",
    "equal-pressure-cut",
    "liquid-pressure-demo",
    "shaped-vessels",
    "household-current",
    "elastic-contact",
    "elastic-incline",
    "mirror-3d",
    "lever-equilibrium",
    "pulley-comparison",
    "pulley-block",
    "horizontal-fixed",
    "horizontal-moving",
    "piston-pump",
    "solenoid",
    "circuit",
    "lamp-power",
    "atmosphere",
    "inclined-plane",
    "pulley-efficiency",
    "lifting-work",
    "mirror",
    "prism",
    "magnet",
    "ammeter",
    "buoyancy",
    "pulley",
    "friction",
    "pressure",
    "vessels",
    "two-forces",
    "solid-pressure",
    "kinetic-energy",
    "pendulum",
    "lever",
    "lens",
    "geo-contours",
    "geo-ocean",
    "geo-fronts",
    "geo-breezes",
    "geo-folds-faults",
    "geo-global-circulation",
    "geo-alluvial-fan",
    "geo-groundwater",
    "geo-ocean-currents",
    "geo-moon-phases",
    "high-phys-newton",
    "high-phys-energy",
    "high-phys-projectile",
    "high-phys-induction",
    "high-phys-momentum",
    "high-phys-interference",
    "bio-eye",
    "bio-dna-replication",
    "bio-pigments",
    "bio-pcr",
    "bio-red-cell",
    "chem-simple-distillation",
    "chem-distillation-apparatus",
    "chem-co2-fountain",
    "chem-hcl-fountain",
    "chem-zinc-fountain",
    "chem-gold-foil",
    "chem-co2-funnel"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(Polyline3D, manifest, container, options);
}

export const Component = Polyline3D;
export { Polyline3D, Viewport3D };
export default Polyline3D;
