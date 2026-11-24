// 独立 3D 仪器组件入口：凸面镜 (convex-mirror)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { ConvexMirror } from "./component.js";

export const manifest = {
  "id": "convex-mirror",
  "exportName": "ConvexMirror",
  "zhName": "凸面镜",
  "category": "optics",
  "categoryZh": "光学仪器",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "球面凸面反射镜与支架",
  "defaults": {
    "curvature": 0.4
  },
  "propsSchema": [
    {
      "key": "curvature",
      "type": "number",
      "default": 0.4,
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
  return mountApparatus(ConvexMirror, manifest, container, options);
}

export const Component = ConvexMirror;
export { ConvexMirror, Viewport3D };
export default ConvexMirror;
