// 独立 3D 仪器组件入口：梯形单/双孔橡胶塞 (rubber-stopper)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { RubberStopper } from "./component.js";

export const manifest = {
  "id": "rubber-stopper",
  "exportName": "RubberStopper",
  "zhName": "梯形单/双孔橡胶塞",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": "dt",
  "author": "extracted",
  "description": "可点击插拔的密封梯形黑灰橡胶塞",
  "defaults": {
    "radius": 0.35,
    "height": 0.2
  },
  "propsSchema": [
    {
      "key": "radius",
      "type": "number",
      "default": 0.35,
      "desc": "下底半径"
    },
    {
      "key": "height",
      "type": "number",
      "default": 0.2,
      "desc": "胶塞高度"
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
  "usedInCount": 23,
  "usedInExperiments": [
    "bio-breathing",
    "chem-oxygen",
    "chem-reduction",
    "chem-air-oxygen",
    "chem-fountain",
    "chem-co2",
    "chem-copper-mass",
    "chem-extinguisher",
    "chem-lime-aging",
    "chem-peroxide-co2",
    "chem-hydrogen-peroxide",
    "chem-water-hardness",
    "chem-simple-distillation",
    "chem-distillation-apparatus",
    "chem-co2-fountain",
    "chem-carbon-sulfuric",
    "chem-hcl-fountain",
    "chem-zinc-fountain",
    "chem-ammonia-preparation",
    "chem-airtightness",
    "chem-co2-funnel",
    "chem-hydrogen-water",
    "chem-chlorate-oxygen"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(RubberStopper, manifest, container, options);
}

export const Component = RubberStopper;
export { RubberStopper, Viewport3D };
export default RubberStopper;
