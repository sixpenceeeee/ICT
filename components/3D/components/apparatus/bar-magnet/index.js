// 独立 3D 仪器组件入口：条形磁铁（N / S 极） (bar-magnet)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { BarMagnet } from "./component.js";

export const manifest = {
  "id": "bar-magnet",
  "exportName": "BarMagnet",
  "zhName": "条形磁铁（N / S 极）",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": "R",
  "author": "extracted",
  "description": "红蓝分色、带防滚底座与 N/S 极性标识的条形永磁铁（支持点击翻转极性）",
  "defaults": {
    "polarity": 0,
    "showLabels": true
  },
  "propsSchema": [
    {
      "key": "polarity",
      "type": "number",
      "default": 0,
      "desc": "0 为左N右S，1 为左S右N"
    },
    {
      "key": "showLabels",
      "type": "boolean",
      "default": true,
      "desc": "是否显示 N / S 极字样"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": "polarity",
  "camera": [
    2.2,
    2.2,
    3.9
  ],
  "target": [
    0,
    1.05,
    0
  ],
  "usedInCount": 2,
  "usedInExperiments": [
    "magnet",
    "high-phys-induction"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(BarMagnet, manifest, container, options);
}

export const Component = BarMagnet;
export { BarMagnet, Viewport3D };
export default BarMagnet;
