// 独立 3D 仪器组件入口：精密金属圆柱轴 (metal-cylinder)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { MetalCylinder } from "./component.js";

export const manifest = {
  "id": "metal-cylinder",
  "exportName": "MetalCylinder",
  "zhName": "精密金属圆柱轴",
  "category": "common",
  "categoryZh": "实验台、标注与通用原语",
  "discipline": "common",
  "sourceSymbol": "kt",
  "author": "extracted",
  "description": "高中设备用圆柱形金属机械构件",
  "defaults": {
    "radius": 0.2,
    "length": 0.9,
    "color": "#909ea4"
  },
  "propsSchema": [
    {
      "key": "radius",
      "type": "number",
      "default": 0.2,
      "desc": "半径"
    },
    {
      "key": "length",
      "type": "number",
      "default": 0.9,
      "desc": "轴长"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.8,
    2.2,
    3.8
  ],
  "target": [
    0,
    1.1,
    0
  ],
  "usedInCount": 9,
  "usedInExperiments": [
    "high-phys-ticker",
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
  return mountApparatus(MetalCylinder, manifest, container, options);
}

export const Component = MetalCylinder;
export { MetalCylinder, Viewport3D };
export default MetalCylinder;
