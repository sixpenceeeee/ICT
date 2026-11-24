// 独立 3D 仪器组件入口：平底烧瓶 (flat-bottom-flask)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { FlatBottomFlask } from "./component.js";

export const manifest = {
  "id": "flat-bottom-flask",
  "exportName": "FlatBottomFlask",
  "zhName": "平底烧瓶",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "平底圆身、带颈口的玻璃烧瓶",
  "defaults": {
    "fill": 0.45
  },
  "propsSchema": [
    {
      "key": "fill",
      "type": "number",
      "default": 0.45,
      "desc": "液面比例 (0~0.85)"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.51,
    1.215
  ],
  "target": [
    0,
    0.9788,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(FlatBottomFlask, manifest, container, options);
}

export const Component = FlatBottomFlask;
export { FlatBottomFlask, Viewport3D };
export default FlatBottomFlask;
