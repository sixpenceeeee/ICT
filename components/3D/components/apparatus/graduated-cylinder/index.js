// 独立 3D 仪器组件入口：带刻度量筒 / 集气筒 (graduated-cylinder)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { GraduatedCylinder } from "./component.js";

export const manifest = {
  "id": "graduated-cylinder",
  "exportName": "GraduatedCylinder",
  "zhName": "带刻度量筒 / 集气筒",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": "Oa",
  "author": "extracted",
  "description": "带高清 mL 刻度贴图量筒/集气定量玻璃筒",
  "defaults": {
    "radius": 0.55,
    "height": 2,
    "capacity": 200,
    "inverted": false
  },
  "propsSchema": [
    {
      "key": "radius",
      "type": "number",
      "default": 0.55,
      "desc": "圆柱筒半径"
    },
    {
      "key": "height",
      "type": "number",
      "default": 2,
      "desc": "总高"
    },
    {
      "key": "capacity",
      "type": "number",
      "default": 200,
      "desc": "满刻度 mL"
    },
    {
      "key": "inverted",
      "type": "boolean",
      "default": false,
      "desc": "是否倒置（排水集气刻度方向）"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2,
    2.5,
    4.2
  ],
  "target": [
    0,
    1.45,
    0
  ],
  "usedInCount": 9,
  "usedInExperiments": [
    "chem-oxygen",
    "chem-electrolysis",
    "chem-golden-rain",
    "chem-air-oxygen",
    "chem-simple-distillation",
    "chem-distillation-apparatus",
    "chem-barium-neutralization",
    "chem-hydrogen-water",
    "physics-buoyancy"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(GraduatedCylinder, manifest, container, options);
}

export const Component = GraduatedCylinder;
export { GraduatedCylinder, Viewport3D };
export default GraduatedCylinder;
