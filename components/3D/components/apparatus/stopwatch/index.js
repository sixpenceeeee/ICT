// 独立 3D 仪器组件入口：机械秒表 (stopwatch)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { Stopwatch } from "./component.js";

export const manifest = {
  "id": "stopwatch",
  "exportName": "Stopwatch",
  "zhName": "机械秒表",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "表盘、大秒针、小分针与表冠组成的机械秒表",
  "defaults": {
    "seconds": 12.5
  },
  "propsSchema": [
    {
      "key": "seconds",
      "type": "number",
      "default": 12.5,
      "desc": "读数 (s)，同时驱动大秒针与小分针"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.37,
    1.215
  ],
  "target": [
    0,
    0.8332,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(Stopwatch, manifest, container, options);
}

export const Component = Stopwatch;
export { Stopwatch, Viewport3D };
export default Stopwatch;
