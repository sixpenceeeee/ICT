// 独立 3D 仪器组件入口：重垂线 (plumb-bob)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { PlumbBob } from "./component.js";

export const manifest = {
  "id": "plumb-bob",
  "exportName": "PlumbBob",
  "zhName": "重垂线",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "支架、细线与锥形铅锤组成的重垂线",
  "defaults": {
    "angle": 0
  },
  "propsSchema": [
    {
      "key": "angle",
      "type": "number",
      "default": 0,
      "desc": "摆线偏角 (rad)"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.9409090909090908,
    2.146103896103896,
    2.0162337662337664
  ],
  "target": [
    0,
    1.27,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(PlumbBob, manifest, container, options);
}

export const Component = PlumbBob;
export { PlumbBob, Viewport3D };
export default PlumbBob;
