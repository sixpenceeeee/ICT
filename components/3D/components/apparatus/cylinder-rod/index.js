// 独立 3D 仪器组件入口：两点间金属连接杆 (cylinder-rod)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { CylinderRod } from "./component.js";

export const manifest = {
  "id": "cylinder-rod",
  "exportName": "CylinderRod",
  "zhName": "两点间金属连接杆",
  "category": "common",
  "categoryZh": "实验台、标注与通用原语",
  "discipline": "common",
  "sourceSymbol": "k",
  "author": "extracted",
  "description": "自动求解两点间长度与空间四元数朝向的万能圆柱金属杆原语",
  "defaults": {
    "from": [
      -0.7,
      0.25,
      0
    ],
    "to": [
      0.7,
      0.75,
      0
    ],
    "radius": 0.04,
    "color": "#b2b7c1"
  },
  "propsSchema": [
    {
      "key": "from",
      "type": "vec3",
      "default": [
        -0.7,
        0.25,
        0
      ],
      "desc": "起点"
    },
    {
      "key": "to",
      "type": "vec3",
      "default": [
        0.7,
        0.75,
        0
      ],
      "desc": "终点"
    },
    {
      "key": "radius",
      "type": "number",
      "default": 0.04,
      "desc": "半径"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2,
    2.2,
    3.9
  ],
  "target": [
    0,
    1.15,
    0
  ],
  "usedInCount": 110,
  "usedInExperiments": [
    "bio-leaf-structure",
    "bio-leaf-starch",
    "bio-breathing",
    "chem-oxygen",
    "chem-iron-burn",
    "chem-electrolysis",
    "chem-dust",
    "chem-reduction",
    "chem-golden-rain",
    "chem-elements",
    "chem-snake",
    "chem-air-oxygen",
    "chem-fountain",
    "chem-water-smoke",
    "chem-co2",
    "chem-copper-mass",
    "chem-extinguisher",
    "chem-atomic-structure",
    "chem-equation-balance",
    "chem-wax-melting",
    "chem-lime-aging",
    "chem-iodine-sublimation",
    "chem-peroxide-co2",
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
    "balance",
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
    "geo-erosion",
    "high-phys-ticker",
    "high-phys-hooke",
    "high-phys-newton",
    "high-phys-energy",
    "high-phys-projectile",
    "high-phys-resistivity",
    "high-phys-emf",
    "high-phys-induction",
    "high-phys-momentum",
    "high-phys-interference",
    "bio-flower",
    "bio-pigments",
    "chem-hydrogen-peroxide",
    "chem-oxygen-support",
    "chem-water-hardness",
    "chem-simple-distillation",
    "chem-distillation-apparatus",
    "chem-co2-fountain",
    "chem-carbon-sulfuric",
    "chem-barium-neutralization",
    "chem-hcl-fountain",
    "chem-zinc-fountain",
    "chem-naoh-aging",
    "chem-sulfate-test",
    "chem-ammonia-preparation",
    "chem-alcohol-flame",
    "chem-sulfuric-dilution",
    "chem-charcoal-burning",
    "chem-gold-foil",
    "chem-airtightness",
    "chem-co2-funnel",
    "chem-hydrogen-water",
    "chem-chlorate-oxygen",
    "chem-candle-observation",
    "chem-acid-base-salt",
    "chem-metal-activity",
    "chem-sulfur-burning"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(CylinderRod, manifest, container, options);
}

export const Component = CylinderRod;
export { CylinderRod, Viewport3D };
export default CylinderRod;
