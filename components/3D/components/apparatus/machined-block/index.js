// 独立 3D 仪器组件入口：精密机械加工金属块 (machined-block)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { MachinedBlock } from "./component.js";

export const manifest = {
  "id": "machined-block",
  "exportName": "MachinedBlock",
  "zhName": "精密机械加工金属块",
  "category": "common",
  "categoryZh": "实验台、标注与通用原语",
  "discipline": "common",
  "sourceSymbol": "J",
  "author": "extracted",
  "description": "用于高中精密仪表外壳的带倒角微磨砂金属长方体",
  "defaults": {
    "size": [
      0.95,
      0.4,
      0.7
    ],
    "color": "#6e7e86",
    "metal": 0.72,
    "rough": 0.29
  },
  "propsSchema": [
    {
      "key": "size",
      "type": "vec3",
      "default": [
        0.95,
        0.4,
        0.7
      ],
      "desc": "尺寸"
    },
    {
      "key": "color",
      "type": "string",
      "default": "#6e7e86",
      "desc": "颜色"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.8,
    2.1,
    3.8
  ],
  "target": [
    0,
    1,
    0
  ],
  "usedInCount": 10,
  "usedInExperiments": [
    "high-phys-ticker",
    "high-phys-hooke",
    "high-phys-newton",
    "high-phys-energy",
    "high-phys-projectile",
    "high-phys-resistivity",
    "high-phys-emf",
    "high-phys-induction",
    "high-phys-momentum",
    "high-phys-interference"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(MachinedBlock, manifest, container, options);
}

export const Component = MachinedBlock;
export { MachinedBlock, Viewport3D };
export default MachinedBlock;
