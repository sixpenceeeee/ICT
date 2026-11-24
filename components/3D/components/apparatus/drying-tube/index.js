// 独立 3D 仪器组件入口：干燥管 (drying-tube)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { DryingTube } from "./component.js";

export const manifest = {
  "id": "drying-tube",
  "exportName": "DryingTube",
  "zhName": "干燥管",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "球形干燥管，内装颗粒干燥剂",
  "defaults": {
    "granules": 14
  },
  "propsSchema": [
    {
      "key": "granules",
      "type": "number",
      "default": 14,
      "desc": "干燥剂颗粒数 (4~24)"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.7854545454545454,
    1.728051948051948,
    1.683116883116883
  ],
  "target": [
    0,
    0.9892000000000001,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(DryingTube, manifest, container, options);
}

export const Component = DryingTube;
export { DryingTube, Viewport3D };
export default DryingTube;
