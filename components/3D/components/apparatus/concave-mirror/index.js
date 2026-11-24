// 独立 3D 仪器组件入口：凹面镜 (concave-mirror)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { ConcaveMirror } from "./component.js";

export const manifest = {
  "id": "concave-mirror",
  "exportName": "ConcaveMirror",
  "zhName": "凹面镜",
  "category": "optics",
  "categoryZh": "光学仪器",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "球面凹面反射镜与支架",
  "defaults": {
    "curvature": 0.55
  },
  "propsSchema": [
    {
      "key": "curvature",
      "type": "number",
      "default": 0.55,
      "desc": "球面曲率半径 (m)"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.809181818181818,
    1.9506493506493505,
    1.7339610389610387
  ],
  "target": [
    0,
    1.1972,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(ConcaveMirror, manifest, container, options);
}

export const Component = ConcaveMirror;
export { ConcaveMirror, Viewport3D };
export default ConcaveMirror;
