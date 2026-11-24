// 独立 3D 仪器组件入口：高中紧凑型单刀开关 (compact-switch)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { CompactSwitch } from "./component.js";

export const manifest = {
  "id": "compact-switch",
  "exportName": "CompactSwitch",
  "zhName": "高中紧凑型单刀开关",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": "yp",
  "author": "extracted",
  "description": "用于高中电磁学面板电路的紧凑单刀开关",
  "defaults": {
    "closed": 1
  },
  "propsSchema": [
    {
      "key": "closed",
      "type": "number",
      "default": 1,
      "desc": "是否闭合（1/0）"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.8,
    2,
    3.8
  ],
  "target": [
    0,
    0.95,
    0
  ],
  "usedInCount": 2,
  "usedInExperiments": [
    "high-phys-emf",
    "high-phys-induction"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(CompactSwitch, manifest, container, options);
}

export const Component = CompactSwitch;
export { CompactSwitch, Viewport3D };
export default CompactSwitch;
