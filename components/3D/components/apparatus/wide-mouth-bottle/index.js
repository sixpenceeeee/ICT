// 独立 3D 仪器组件入口：广口瓶 (wide-mouth-bottle)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { WideMouthBottle } from "./component.js";

export const manifest = {
  "id": "wide-mouth-bottle",
  "exportName": "WideMouthBottle",
  "zhName": "广口瓶",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "磨砂广口试剂瓶与瓶塞，盛放固体",
  "defaults": {
    "fill": 0.5
  },
  "propsSchema": [
    {
      "key": "fill",
      "type": "number",
      "default": 0.5,
      "desc": "固体量比例 (0~0.85)"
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
  return mountApparatus(WideMouthBottle, manifest, container, options);
}

export const Component = WideMouthBottle;
export { WideMouthBottle, Viewport3D };
export default WideMouthBottle;
