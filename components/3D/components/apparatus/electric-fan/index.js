// 独立 3D 仪器组件入口：家用电风扇负载 (electric-fan)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { ElectricFan } from "./component.js";

export const manifest = {
  "id": "electric-fan",
  "exportName": "ElectricFan",
  "zhName": "家用电风扇负载",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": "V9",
  "author": "extracted",
  "description": "带网罩支架与底座的家庭电路电动机风扇负载（源自 household-current）",
  "defaults": {
    "powered": true
  },
  "propsSchema": [
    {
      "key": "powered",
      "type": "boolean",
      "default": true,
      "desc": "运转供电状态"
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
  return mountApparatus(ElectricFan, manifest, container, options);
}

export const Component = ElectricFan;
export { ElectricFan, Viewport3D };
export default ElectricFan;
