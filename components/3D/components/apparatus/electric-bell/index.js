// 独立 3D 仪器组件入口：电铃 (electric-bell)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { ElectricBell } from "./component.js";

export const manifest = {
  "id": "electric-bell",
  "exportName": "ElectricBell",
  "zhName": "电铃",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "电磁铁、衔铁、小锤与铃碗组成的直流电铃",
  "defaults": {
    "ringing": true
  },
  "propsSchema": [
    {
      "key": "ringing",
      "type": "boolean",
      "default": true,
      "desc": "是否通电振铃"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.57,
    1.215
  ],
  "target": [
    0,
    1.0412,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(ElectricBell, manifest, container, options);
}

export const Component = ElectricBell;
export { ElectricBell, Viewport3D };
export default ElectricBell;
