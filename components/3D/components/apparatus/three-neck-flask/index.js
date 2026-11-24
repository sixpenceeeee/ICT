// 独立 3D 仪器组件入口：三口烧瓶 (three-neck-flask)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { ThreeNeckFlask } from "./component.js";

export const manifest = {
  "id": "three-neck-flask",
  "exportName": "ThreeNeckFlask",
  "zhName": "三口烧瓶",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "圆底三口烧瓶，中口与两个斜口",
  "defaults": {
    "fill": 0.4
  },
  "propsSchema": [
    {
      "key": "fill",
      "type": "number",
      "default": 0.4,
      "desc": "液面比例 (0~0.7)"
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
  return mountApparatus(ThreeNeckFlask, manifest, container, options);
}

export const Component = ThreeNeckFlask;
export { ThreeNeckFlask, Viewport3D };
export default ThreeNeckFlask;
