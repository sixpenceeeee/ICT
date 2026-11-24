// 独立 3D 仪器组件入口：容量瓶 (volumetric-flask)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { VolumetricFlask } from "./component.js";

export const manifest = {
  "id": "volumetric-flask",
  "exportName": "VolumetricFlask",
  "zhName": "容量瓶",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "带刻度线与磨口塞的容量瓶",
  "defaults": {
    "volume": 250,
    "fill": 0.6
  },
  "propsSchema": [
    {
      "key": "volume",
      "type": "number",
      "default": 250,
      "desc": "规格 (mL)"
    },
    {
      "key": "fill",
      "type": "number",
      "default": 0.6,
      "desc": "液面高度比例"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.6209999999999999,
    1.6714285714285715,
    1.3307142857142855
  ],
  "target": [
    0,
    1.0932,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(VolumetricFlask, manifest, container, options);
}

export const Component = VolumetricFlask;
export { VolumetricFlask, Viewport3D };
export default VolumetricFlask;
