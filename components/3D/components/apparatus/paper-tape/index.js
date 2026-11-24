// 独立 3D 仪器组件入口：打点计时器纸带点迹 (paper-tape)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { PaperTape } from "./component.js";

export const manifest = {
  "id": "paper-tape",
  "exportName": "PaperTape",
  "zhName": "打点计时器纸带点迹",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": "mb",
  "author": "extracted",
  "description": "带连续黑色点与红色最新计数点的测量纸带",
  "defaults": {
    "points": [
      0.1,
      0.22,
      0.38,
      0.58,
      0.82
    ],
    "end": 0.58
  },
  "propsSchema": [
    {
      "key": "points",
      "type": "number[]",
      "default": [
        0.1,
        0.22,
        0.38,
        0.58,
        0.82
      ],
      "desc": "各点位置比例"
    },
    {
      "key": "end",
      "type": "number",
      "default": 0.58,
      "desc": "纸带末端横坐标"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2.4,
    2.2,
    4.2
  ],
  "target": [
    0,
    0.9,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "high-phys-ticker"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(PaperTape, manifest, container, options);
}

export const Component = PaperTape;
export { PaperTape, Viewport3D };
export default PaperTape;
