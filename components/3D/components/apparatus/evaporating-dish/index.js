// 独立 3D 仪器组件入口：蒸发皿 (evaporating-dish)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { EvaporatingDish } from "./component.js";

export const manifest = {
  "id": "evaporating-dish",
  "exportName": "EvaporatingDish",
  "zhName": "蒸发皿",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "带嘴瓷蒸发皿，可设置液面",
  "defaults": {
    "fill": 0.35
  },
  "propsSchema": [
    {
      "key": "fill",
      "type": "number",
      "default": 0.35,
      "desc": "液面高度比例"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5890909090909091,
    1.411038961038961,
    1.2623376623376623
  ],
  "target": [
    0,
    0.854,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(EvaporatingDish, manifest, container, options);
}

export const Component = EvaporatingDish;
export { EvaporatingDish, Viewport3D };
export default EvaporatingDish;
