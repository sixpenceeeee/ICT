// 独立 3D 仪器组件入口：电磁铁 (electromagnet)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { Electromagnet } from "./component.js";

export const manifest = {
  "id": "electromagnet",
  "exportName": "Electromagnet",
  "zhName": "电磁铁",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "U 形铁芯、双线圈、衔铁与挂钩组成的电磁铁，可演示匝数对磁力的影响",
  "defaults": {
    "turns": 300,
    "powered": true
  },
  "propsSchema": [
    {
      "key": "turns",
      "type": "number",
      "default": 300,
      "desc": "单个线圈匝数（影响绕线密度）"
    },
    {
      "key": "powered",
      "type": "boolean",
      "default": true,
      "desc": "是否通电"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.809181818181818,
    1.9506493506493505,
    1.7339610389610387
  ],
  "target": [
    0,
    1.1972,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(Electromagnet, manifest, container, options);
}

export const Component = Electromagnet;
export { Electromagnet, Viewport3D };
export default Electromagnet;
