// 独立 3D 仪器组件入口：3D 空间矢量箭头 (arrow-vector)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { ArrowVector } from "./component.js";

export const manifest = {
  "id": "arrow-vector",
  "exportName": "ArrowVector",
  "zhName": "3D 空间矢量箭头",
  "category": "common",
  "categoryZh": "实验台、标注与通用原语",
  "discipline": "common",
  "sourceSymbol": "vn",
  "author": "extracted",
  "description": "由圆柱杆与圆锥箭镞组成的立体力学受力 / 气流 / 磁场矢量箭头",
  "defaults": {
    "from": [
      -0.7,
      0.45,
      0
    ],
    "to": [
      0.8,
      0.45,
      0
    ],
    "color": "#f4bf6e"
  },
  "propsSchema": [
    {
      "key": "from",
      "type": "vec3",
      "default": [
        -0.7,
        0.45,
        0
      ],
      "desc": "起点"
    },
    {
      "key": "to",
      "type": "vec3",
      "default": [
        0.8,
        0.45,
        0
      ],
      "desc": "箭头指向终点"
    },
    {
      "key": "color",
      "type": "string",
      "default": "#f4bf6e",
      "desc": "颜色"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2,
    2.2,
    3.9
  ],
  "target": [
    0,
    1.15,
    0
  ],
  "usedInCount": 9,
  "usedInExperiments": [
    "geo-rotation",
    "geo-seasons",
    "geo-graticule",
    "geo-plates",
    "geo-fronts",
    "geo-breezes",
    "geo-folds-faults",
    "geo-ocean-currents",
    "geo-moon-phases"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(ArrowVector, manifest, container, options);
}

export const Component = ArrowVector;
export { ArrowVector, Viewport3D };
export default ArrowVector;
