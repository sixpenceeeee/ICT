// 独立 3D 仪器组件入口：U 形压强计 (u-tube-manometer)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { UTubeManometer } from "./component.js";

export const manifest = {
  "id": "u-tube-manometer",
  "exportName": "UTubeManometer",
  "zhName": "U 形压强计",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "带刻度板的 U 形玻璃管压强计，两侧液柱高度差可调",
  "defaults": {
    "delta": 0.12
  },
  "propsSchema": [
    {
      "key": "delta",
      "type": "number",
      "default": 0.12,
      "desc": "两侧液柱高度差 (m)"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.715090909090909,
    1.8110389610389608,
    1.5323376623376623
  ],
  "target": [
    0,
    1.1452,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(UTubeManometer, manifest, container, options);
}

export const Component = UTubeManometer;
export { UTubeManometer, Viewport3D };
export default UTubeManometer;
