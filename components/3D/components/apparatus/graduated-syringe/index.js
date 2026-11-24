// 独立 3D 仪器组件入口：定量注射器（300 mL） (graduated-syringe)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { GraduatedSyringe } from "./component.js";

export const manifest = {
  "id": "graduated-syringe",
  "exportName": "GraduatedSyringe",
  "zhName": "定量注射器（300 mL）",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": "Li",
  "author": "extracted",
  "description": "含针筒刻度贴图、可变行程推杆与橡胶活塞的大容量测量注射器",
  "defaults": {
    "volume": 120,
    "capacity": 300
  },
  "propsSchema": [
    {
      "key": "volume",
      "type": "number",
      "default": 120,
      "desc": "活塞当前推拉刻度 (mL)"
    },
    {
      "key": "capacity",
      "type": "number",
      "default": 300,
      "desc": "最大容量 (mL)"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2.4,
    2.4,
    4.3
  ],
  "target": [
    0,
    1.35,
    0
  ],
  "usedInCount": 5,
  "usedInExperiments": [
    "chem-co2",
    "chem-lime-aging",
    "chem-peroxide-co2",
    "chem-hydrogen-peroxide",
    "chem-chlorate-oxygen"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(GraduatedSyringe, manifest, container, options);
}

export const Component = GraduatedSyringe;
export { GraduatedSyringe, Viewport3D };
export default GraduatedSyringe;
