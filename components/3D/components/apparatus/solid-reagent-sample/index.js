// 独立 3D 仪器组件入口：块状固体药品（锌粒/碳/硫） (solid-reagent-sample)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { SolidReagentSample } from "./component.js";

export const manifest = {
  "id": "solid-reagent-sample",
  "exportName": "SolidReagentSample",
  "zhName": "块状固体药品（锌粒/碳/硫）",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": "Qc",
  "author": "extracted",
  "description": "金属锌粒、木炭块或黄色硫磺块的结晶多面体样品",
  "defaults": {
    "kind": "zinc",
    "visible": true,
    "scale": 1.4
  },
  "propsSchema": [
    {
      "key": "kind",
      "type": "string",
      "default": "zinc",
      "desc": "'zinc' | 'carbon' | 'sulfur'"
    },
    {
      "key": "visible",
      "type": "boolean",
      "default": true,
      "desc": "显隐"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.6,
    2,
    3.6
  ],
  "target": [
    0,
    0.9,
    0
  ],
  "usedInCount": 5,
  "usedInExperiments": [
    "chem-zinc-fountain",
    "chem-ammonia-preparation",
    "chem-charcoal-burning",
    "chem-hydrogen-water",
    "chem-sulfur-burning"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(SolidReagentSample, manifest, container, options);
}

export const Component = SolidReagentSample;
export { SolidReagentSample, Viewport3D };
export default SolidReagentSample;
