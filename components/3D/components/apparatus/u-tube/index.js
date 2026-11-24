// 独立 3D 仪器组件入口：U 形管 (u-tube)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { UTube } from "./component.js";

export const manifest = {
  "id": "u-tube",
  "exportName": "UTube",
  "zhName": "U 形管",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "装液 U 形玻璃管，两侧液面可不等",
  "defaults": {
    "delta": 0.08
  },
  "propsSchema": [
    {
      "key": "delta",
      "type": "number",
      "default": 0.08,
      "desc": "两侧液面高度差 (m)"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.59,
    1.215
  ],
  "target": [
    0,
    1.062,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(UTube, manifest, container, options);
}

export const Component = UTube;
export { UTube, Viewport3D };
export default UTube;
