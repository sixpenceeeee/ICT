// 独立 3D 仪器组件入口：洗瓶 (wash-bottle)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { WashBottle } from "./component.js";

export const manifest = {
  "id": "wash-bottle",
  "exportName": "WashBottle",
  "zhName": "洗瓶",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "塑料洗瓶（瓶身、弯管与喷嘴）",
  "defaults": {
    "fill": 0.6,
    "squeeze": false
  },
  "propsSchema": [
    {
      "key": "fill",
      "type": "number",
      "default": 0.6,
      "desc": "液面高度比例"
    },
    {
      "key": "squeeze",
      "type": "boolean",
      "default": false,
      "desc": "是否挤出水滴"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.55,
    1.215
  ],
  "target": [
    0,
    1.0204,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(WashBottle, manifest, container, options);
}

export const Component = WashBottle;
export { WashBottle, Viewport3D };
export default WashBottle;
