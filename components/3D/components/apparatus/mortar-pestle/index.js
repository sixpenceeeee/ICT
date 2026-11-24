// 独立 3D 仪器组件入口：研钵 (mortar-pestle)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { MortarPestle } from "./component.js";

export const manifest = {
  "id": "mortar-pestle",
  "exportName": "MortarPestle",
  "zhName": "研钵",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "陶瓷研钵与研杵",
  "defaults": {
    "grind": 0.3
  },
  "propsSchema": [
    {
      "key": "grind",
      "type": "number",
      "default": 0.3,
      "desc": "研磨位置 (0~1)"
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
  return mountApparatus(MortarPestle, manifest, container, options);
}

export const Component = MortarPestle;
export { MortarPestle, Viewport3D };
export default MortarPestle;
