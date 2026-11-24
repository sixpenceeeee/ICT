// 独立 3D 仪器组件入口：普通漏斗 (funnel)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { Funnel } from "./component.js";

export const manifest = {
  "id": "funnel",
  "exportName": "Funnel",
  "zhName": "普通漏斗",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "60° 锥角玻璃漏斗",
  "defaults": {
    "radius": 0.24
  },
  "propsSchema": [
    {
      "key": "radius",
      "type": "number",
      "default": 0.24,
      "desc": "漏斗口半径 (m)"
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
  return mountApparatus(Funnel, manifest, container, options);
}

export const Component = Funnel;
export { Funnel, Viewport3D };
export default Funnel;
