// 独立 3D 仪器组件入口：燃烧匙 (combustion-spoon)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { CombustionSpoon } from "./component.js";

export const manifest = {
  "id": "combustion-spoon",
  "exportName": "CombustionSpoon",
  "zhName": "燃烧匙",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "铜质燃烧匙（可装硫粉/木炭）",
  "defaults": {
    "content": "sulfur"
  },
  "propsSchema": [
    {
      "key": "content",
      "type": "string",
      "default": "sulfur",
      "desc": "'sulfur' 硫粉 / 'carbon' 木炭"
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
  return mountApparatus(CombustionSpoon, manifest, container, options);
}

export const Component = CombustionSpoon;
export { CombustionSpoon, Viewport3D };
export default CombustionSpoon;
