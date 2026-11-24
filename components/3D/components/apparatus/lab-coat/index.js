// 独立 3D 仪器组件入口：实验服 (lab-coat)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { LabCoat } from "./component.js";

export const manifest = {
  "id": "lab-coat",
  "exportName": "LabCoat",
  "zhName": "实验服",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "白大褂搭在简易挂杆上：底座+立杆+挂钩，肩、前后身片、两袖、翻领、纽扣俱全",
  "defaults": {},
  "propsSchema": [],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.59,
    1.215
  ],
  "target": [
    0,
    1.062,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(LabCoat, manifest, container, options);
}

export const Component = LabCoat;
export { LabCoat, Viewport3D };
export default LabCoat;
