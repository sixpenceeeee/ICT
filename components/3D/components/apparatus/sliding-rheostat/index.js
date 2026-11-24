// 独立 3D 仪器组件入口：滑动变阻器 (sliding-rheostat)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { SlidingRheostat } from "./component.js";

export const manifest = {
  "id": "sliding-rheostat",
  "exportName": "SlidingRheostat",
  "zhName": "滑动变阻器",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": "wb",
  "author": "extracted",
  "description": "含绝缘瓷筒、金属丝密绕线圈、金属导杆、可滑动滑片与双接线柱的滑动变阻器（已归心）",
  "defaults": {
    "load": 8
  },
  "propsSchema": [
    {
      "key": "load",
      "type": "number",
      "default": 8,
      "desc": "滑片电阻值（约 2~18 Ω，控制滑片位置）"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2.4,
    2.3,
    4.1
  ],
  "target": [
    0,
    1.1,
    0
  ],
  "usedInCount": 2,
  "usedInExperiments": [
    "lamp-power",
    "high-phys-emf"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(SlidingRheostat, manifest, container, options);
}

export const Component = SlidingRheostat;
export { SlidingRheostat, Viewport3D };
export default SlidingRheostat;
