// 独立 3D 仪器组件入口：启普发生器 (kipp-generator)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { KippGenerator } from "./component.js";

export const manifest = {
  "id": "kipp-generator",
  "exportName": "KippGenerator",
  "zhName": "启普发生器",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "球形漏斗、反应球、底座与活塞组成的气体发生器",
  "defaults": {
    "valve": 0.4
  },
  "propsSchema": [
    {
      "key": "valve",
      "type": "number",
      "default": 0.4,
      "desc": "活塞开度 (0~1)"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.7903636363636363,
    1.9227272727272726,
    1.6936363636363634
  ],
  "target": [
    0,
    1.1868,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(KippGenerator, manifest, container, options);
}

export const Component = KippGenerator;
export { KippGenerator, Viewport3D };
export default KippGenerator;
