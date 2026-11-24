// 独立 3D 仪器组件入口：玻璃棒 (glass-rod)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { GlassRod } from "./component.js";

export const manifest = {
  "id": "glass-rod",
  "exportName": "GlassRod",
  "zhName": "玻璃棒",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "圆头玻璃搅拌棒",
  "defaults": {
    "length": 0.7
  },
  "propsSchema": [
    {
      "key": "length",
      "type": "number",
      "default": 0.7,
      "desc": "棒长 (m)"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.6218181818181818,
    1.3722077922077922,
    1.3324675324675326
  ],
  "target": [
    0,
    0.7812,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(GlassRod, manifest, container, options);
}

export const Component = GlassRod;
export { GlassRod, Viewport3D };
export default GlassRod;
