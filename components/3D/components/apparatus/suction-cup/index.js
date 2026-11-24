// 独立 3D 仪器组件入口：吸盘 (suction-cup)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { SuctionCup } from "./component.js";

export const manifest = {
  "id": "suction-cup",
  "exportName": "SuctionCup",
  "zhName": "吸盘",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "橡胶吸盘、挂钩与重物，可演示大气压",
  "defaults": {
    "attached": true,
    "load": 2
  },
  "propsSchema": [
    {
      "key": "attached",
      "type": "boolean",
      "default": true,
      "desc": "是否吸附"
    },
    {
      "key": "load",
      "type": "number",
      "default": 2,
      "desc": "挂重数量"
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
  return mountApparatus(SuctionCup, manifest, container, options);
}

export const Component = SuctionCup;
export { SuctionCup, Viewport3D };
export default SuctionCup;
