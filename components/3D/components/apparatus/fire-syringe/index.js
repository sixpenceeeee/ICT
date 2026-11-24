// 独立 3D 仪器组件入口：压缩空气点火仪 (fire-syringe)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { FireSyringe } from "./component.js";

export const manifest = {
  "id": "fire-syringe",
  "exportName": "FireSyringe",
  "zhName": "压缩空气点火仪",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "厚壁玻璃筒、活塞与筒底硝化棉组成的压缩点火装置",
  "defaults": {
    "compressed": 0.7,
    "fired": true
  },
  "propsSchema": [
    {
      "key": "compressed",
      "type": "number",
      "default": 0.7,
      "desc": "活塞下压量 (0~1)"
    },
    {
      "key": "fired",
      "type": "boolean",
      "default": true,
      "desc": "是否点燃"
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
  return mountApparatus(FireSyringe, manifest, container, options);
}

export const Component = FireSyringe;
export { FireSyringe, Viewport3D };
export default FireSyringe;
