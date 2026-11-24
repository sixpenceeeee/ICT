// 独立 3D 仪器组件入口：弯曲玻璃导气管 (glass-tube)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { GlassTube } from "./component.js";

export const manifest = {
  "id": "glass-tube",
  "exportName": "GlassTube",
  "zhName": "弯曲玻璃导气管",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": "ye",
  "author": "extracted",
  "description": "支持任意 CatmullRom 空间路径的化学弯折导气管",
  "defaults": {
    "points": [
      [
        -0.8,
        0.9,
        0
      ],
      [
        -0.4,
        1.4,
        0
      ],
      [
        0.4,
        1.4,
        0
      ],
      [
        0.8,
        0.4,
        0
      ]
    ],
    "radius": 0.045,
    "color": "#afc9cd"
  },
  "propsSchema": [
    {
      "key": "points",
      "type": "vec3[]",
      "default": [
        [
          -0.8,
          0.9,
          0
        ],
        [
          0.8,
          0.4,
          0
        ]
      ],
      "desc": "样条弯曲路径点"
    },
    {
      "key": "radius",
      "type": "number",
      "default": 0.045,
      "desc": "导管管径"
    },
    {
      "key": "color",
      "type": "string",
      "default": "#afc9cd",
      "desc": "半透玻璃色"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2,
    2.3,
    4
  ],
  "target": [
    0,
    1.35,
    0
  ],
  "usedInCount": 25,
  "usedInExperiments": [
    "bio-breathing",
    "chem-oxygen",
    "chem-electrolysis",
    "chem-dust",
    "chem-reduction",
    "chem-air-oxygen",
    "chem-fountain",
    "chem-co2",
    "chem-extinguisher",
    "chem-lime-aging",
    "chem-peroxide-co2",
    "chem-hydrogen-peroxide",
    "chem-simple-distillation",
    "chem-distillation-apparatus",
    "chem-co2-fountain",
    "chem-carbon-sulfuric",
    "chem-barium-neutralization",
    "chem-hcl-fountain",
    "chem-zinc-fountain",
    "chem-ammonia-preparation",
    "chem-sulfuric-dilution",
    "chem-airtightness",
    "chem-co2-funnel",
    "chem-hydrogen-water",
    "chem-chlorate-oxygen"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(GlassTube, manifest, container, options);
}

export const Component = GlassTube;
export { GlassTube, Viewport3D };
export default GlassTube;
