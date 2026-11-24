// 独立 3D 仪器组件入口：单刀双掷开关 (dpdt-switch)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { DpdtSwitch } from "./component.js";

export const manifest = {
  "id": "dpdt-switch",
  "exportName": "DpdtSwitch",
  "zhName": "单刀双掷开关",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "三接线柱单刀双掷开关，刀片可左右切换",
  "defaults": {
    "position": 0
  },
  "propsSchema": [
    {
      "key": "position",
      "type": "number",
      "default": 0,
      "desc": "0 掷向左、1 居中、2 掷向右"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.44,
    1.215
  ],
  "target": [
    0,
    0.906,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(DpdtSwitch, manifest, container, options);
}

export const Component = DpdtSwitch;
export { DpdtSwitch, Viewport3D };
export default DpdtSwitch;
