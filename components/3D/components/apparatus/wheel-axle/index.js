// 独立 3D 仪器组件入口：轮轴 (wheel-axle)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { WheelAxle } from "./component.js";

export const manifest = {
  "id": "wheel-axle",
  "exportName": "WheelAxle",
  "zhName": "轮轴",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "大轮、细轴与支架组成的轮轴，可演示省力",
  "defaults": {
    "ratio": 3,
    "load": 2
  },
  "propsSchema": [
    {
      "key": "ratio",
      "type": "number",
      "default": 3,
      "desc": "轮径比 (1~5)"
    },
    {
      "key": "load",
      "type": "number",
      "default": 2,
      "desc": "悬挂重物数量"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.54,
    1.215
  ],
  "target": [
    0,
    1.01,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(WheelAxle, manifest, container, options);
}

export const Component = WheelAxle;
export { WheelAxle, Viewport3D };
export default WheelAxle;
