// 独立 3D 仪器组件入口：音叉 (tuning-fork)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { TuningFork } from "./component.js";

export const manifest = {
  "id": "tuning-fork",
  "exportName": "TuningFork",
  "zhName": "音叉",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "带共鸣箱的钢质音叉",
  "defaults": {
    "ringing": true
  },
  "propsSchema": [
    {
      "key": "ringing",
      "type": "boolean",
      "default": true,
      "desc": "是否振动（叉股张开并显示声波环）"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.809181818181818,
    1.9506493506493505,
    1.7339610389610387
  ],
  "target": [
    0,
    1.1972,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(TuningFork, manifest, container, options);
}

export const Component = TuningFork;
export { TuningFork, Viewport3D };
export default TuningFork;
