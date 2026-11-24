// 独立 3D 仪器组件入口：铁圈 (iron-ring)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { IronRing } from "./component.js";

export const manifest = {
  "id": "iron-ring",
  "exportName": "IronRing",
  "zhName": "铁圈",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "铁架台用铁圈与固定夹",
  "defaults": {
    "radius": 0.14
  },
  "propsSchema": [
    {
      "key": "radius",
      "type": "number",
      "default": 0.14,
      "desc": "铁圈半径 (m)"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.47,
    1.215
  ],
  "target": [
    0,
    0.9372,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(IronRing, manifest, container, options);
}

export const Component = IronRing;
export { IronRing, Viewport3D };
export default IronRing;
