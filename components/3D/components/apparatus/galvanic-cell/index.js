// 独立 3D 仪器组件入口：原电池装置 (galvanic-cell)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { GalvanicCell } from "./component.js";

export const manifest = {
  "id": "galvanic-cell",
  "exportName": "GalvanicCell",
  "zhName": "原电池装置",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "锌半电池、铜半电池、盐桥与导线灯泡组成的原电池",
  "defaults": {
    "connected": true
  },
  "propsSchema": [
    {
      "key": "connected",
      "type": "boolean",
      "default": true,
      "desc": "是否接通导线"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.7363636363636363,
    1.7112987012987013,
    1.577922077922078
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
  return mountApparatus(GalvanicCell, manifest, container, options);
}

export const Component = GalvanicCell;
export { GalvanicCell, Viewport3D };
export default GalvanicCell;
