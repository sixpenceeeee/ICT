// 独立 3D 仪器组件入口：家庭大功率电热器 (electric-heater)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { ElectricHeater } from "./component.js";

export const manifest = {
  "id": "electric-heater",
  "exportName": "ElectricHeater",
  "zhName": "家庭大功率电热器",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": "V9",
  "author": "extracted",
  "description": "带三根石英加热丝与保护网框的家庭大功率电暖器负载模型（源自 household-current）",
  "defaults": {
    "powered": true
  },
  "propsSchema": [
    {
      "key": "powered",
      "type": "boolean",
      "default": true,
      "desc": "通电发红热状态"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": "powered",
  "camera": [
    2.1,
    2.2,
    3.9
  ],
  "target": [
    0,
    0.95,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "household-current"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(ElectricHeater, manifest, container, options);
}

export const Component = ElectricHeater;
export { ElectricHeater, Viewport3D };
export default ElectricHeater;
