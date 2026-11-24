// 独立 3D 仪器组件入口：化学长实验台 (chem-lab-bench)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { ChemLabBench } from "./component.js";

export const manifest = {
  "id": "chem-lab-bench",
  "exportName": "ChemLabBench",
  "zhName": "化学长实验台",
  "category": "common",
  "categoryZh": "实验台、标注与通用原语",
  "discipline": "common",
  "sourceSymbol": "Dt",
  "author": "extracted",
  "description": "宽敞的化学多机位玻璃仪器长实验桌",
  "defaults": {
    "width": 7.4,
    "depth": 3.2
  },
  "propsSchema": [
    {
      "key": "width",
      "type": "number",
      "default": 7.4,
      "desc": "长实验台宽度"
    },
    {
      "key": "depth",
      "type": "number",
      "default": 3.2,
      "desc": "长实验台深度"
    }
  ],
  "showBench": false,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    4.8,
    3.5,
    7.6
  ],
  "target": [
    0,
    0.5,
    0
  ],
  "usedInCount": 25,
  "usedInExperiments": [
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
  return mountApparatus(ChemLabBench, manifest, container, options);
}

export const Component = ChemLabBench;
export { ChemLabBench, Viewport3D };
export default ChemLabBench;
