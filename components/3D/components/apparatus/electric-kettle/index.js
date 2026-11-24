// 独立 3D 仪器组件入口：家用不锈钢电水壶 (electric-kettle)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { ElectricKettle } from "./component.js";

export const manifest = {
  "id": "electric-kettle",
  "exportName": "ElectricKettle",
  "zhName": "家用不锈钢电水壶",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": "V9",
  "author": "extracted",
  "description": "带底座、壶嘴、手柄与顶盖的家用电水壶电路负载模块（源自 household-current）",
  "defaults": {
    "powered": true
  },
  "propsSchema": [
    {
      "key": "powered",
      "type": "boolean",
      "default": true,
      "desc": "通电烧水指示灯状态"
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
    1,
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
  return mountApparatus(ElectricKettle, manifest, container, options);
}

export const Component = ElectricKettle;
export { ElectricKettle, Viewport3D };
export default ElectricKettle;
