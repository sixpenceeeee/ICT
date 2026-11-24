// 独立 3D 仪器组件入口：半圆玻璃砖 (semicircular-glass)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { SemicircularGlass } from "./component.js";

export const manifest = {
  "id": "semicircular-glass",
  "exportName": "SemicircularGlass",
  "zhName": "半圆玻璃砖",
  "category": "optics",
  "categoryZh": "光学仪器",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "带量角器底盘的半圆玻璃砖，用于测折射率",
  "defaults": {
    "angle": 0.6
  },
  "propsSchema": [
    {
      "key": "angle",
      "type": "number",
      "default": 0.6,
      "desc": "入射角 (rad)"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.0227272727272727,
    1.8740259740259742,
    2.1915584415584415
  ],
  "target": [
    0,
    0.906,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(SemicircularGlass, manifest, container, options);
}

export const Component = SemicircularGlass;
export { SemicircularGlass, Viewport3D };
export default SemicircularGlass;
