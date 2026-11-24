// 独立 3D 仪器组件入口：培养皿 (petri-dish)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { PetriDish } from "./component.js";

export const manifest = {
  "id": "petri-dish",
  "exportName": "PetriDish",
  "zhName": "培养皿",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "玻璃培养皿（含皿盖与培养基）",
  "defaults": {
    "covered": false,
    "fill": 0.4
  },
  "propsSchema": [
    {
      "key": "covered",
      "type": "boolean",
      "default": false,
      "desc": "是否盖皿盖"
    },
    {
      "key": "fill",
      "type": "number",
      "default": 0.4,
      "desc": "培养基厚度比例"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.35,
    1.215
  ],
  "target": [
    0,
    0.8124,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(PetriDish, manifest, container, options);
}

export const Component = PetriDish;
export { PetriDish, Viewport3D };
export default PetriDish;
