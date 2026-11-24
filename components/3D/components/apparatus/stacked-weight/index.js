// 独立 3D 仪器组件入口：方形/叠放配重砝码块 (stacked-weight)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { StackedWeight } from "./component.js";

export const manifest = {
  "id": "stacked-weight",
  "exportName": "StackedWeight",
  "zhName": "方形/叠放配重砝码块",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": "wi",
  "author": "extracted",
  "description": "用于力学小车或木块加压配重的金属砝码块",
  "defaults": {
    "top": 0,
    "grams": 200
  },
  "propsSchema": [
    {
      "key": "top",
      "type": "number",
      "default": 0,
      "desc": "叠加高度偏移"
    },
    {
      "key": "grams",
      "type": "number",
      "default": 200,
      "desc": "配重克数 (g)"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.8,
    2,
    3.6
  ],
  "target": [
    0,
    0.95,
    0
  ],
  "usedInCount": 4,
  "usedInExperiments": [
    "friction-measure",
    "friction-board",
    "friction-stack",
    "rolling-friction"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(StackedWeight, manifest, container, options);
}

export const Component = StackedWeight;
export { StackedWeight, Viewport3D };
export default StackedWeight;
