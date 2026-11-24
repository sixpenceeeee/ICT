// 独立 3D 仪器组件入口：化学铁架台与铁夹 (chem-stand)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { ChemStand } from "./component.js";

export const manifest = {
  "id": "chem-stand",
  "exportName": "ChemStand",
  "zhName": "化学铁架台与铁夹",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": "Ge",
  "author": "extracted",
  "description": "带可上下定高十字铁夹与重型底座的化学铁架台",
  "defaults": {
    "height": 3.2,
    "clampAt": 1.8,
    "arm": 0.8
  },
  "propsSchema": [
    {
      "key": "height",
      "type": "number",
      "default": 3.2,
      "desc": "立柱总高"
    },
    {
      "key": "clampAt",
      "type": "number",
      "default": 1.8,
      "desc": "铁夹夹持高度"
    },
    {
      "key": "arm",
      "type": "number",
      "default": 0.8,
      "desc": "悬臂延伸距离"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2.6,
    3,
    5
  ],
  "target": [
    0.3,
    1.6,
    0
  ],
  "usedInCount": 30,
  "usedInExperiments": [
    "bio-leaf-starch",
    "chem-oxygen",
    "chem-iron-burn",
    "chem-electrolysis",
    "chem-reduction",
    "chem-fountain",
    "chem-water-smoke",
    "chem-wax-melting",
    "chem-peroxide-co2",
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
    "chem-ammonia-preparation",
    "chem-alcohol-flame",
    "chem-sulfuric-dilution",
    "chem-charcoal-burning",
    "chem-airtightness",
    "chem-co2-funnel",
    "chem-hydrogen-water",
    "chem-chlorate-oxygen",
    "chem-candle-observation",
    "chem-metal-activity",
    "chem-sulfur-burning"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(ChemStand, manifest, container, options);
}

export const Component = ChemStand;
export { ChemStand, Viewport3D };
export default ChemStand;
