// 独立 3D 仪器组件入口：表面皿 (watch-glass)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { WatchGlass } from "./component.js";

export const manifest = {
  "id": "watch-glass",
  "exportName": "WatchGlass",
  "zhName": "表面皿",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "浅凹形玻璃表面皿",
  "defaults": {
    "radius": 0.22
  },
  "propsSchema": [
    {
      "key": "radius",
      "type": "number",
      "default": 0.22,
      "desc": "表面皿半径 (m)"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.35,
    1.215
  ],
  "target": [
    0,
    0.8124,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(WatchGlass, manifest, container, options);
}

export const Component = WatchGlass;
export { WatchGlass, Viewport3D };
export default WatchGlass;
