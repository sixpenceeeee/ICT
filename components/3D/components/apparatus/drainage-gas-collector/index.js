// 独立 3D 仪器组件入口：排水集气装置 (drainage-gas-collector)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { DrainageGasCollector } from "./component.js";

export const manifest = {
  "id": "drainage-gas-collector",
  "exportName": "DrainageGasCollector",
  "zhName": "排水集气装置",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": "Wj",
  "author": "extracted",
  "description": "集成透明水槽、铁架台铁夹、倒置刻度集气量筒与连续逸出气泡的排水集气组合（源自 chem-hydrogen-water）",
  "defaults": {
    "volume": 90,
    "active": true
  },
  "propsSchema": [
    {
      "key": "volume",
      "type": "number|function",
      "default": 90,
      "desc": "收集气体体积 (0~200 mL)"
    },
    {
      "key": "active",
      "type": "boolean|function",
      "default": true,
      "desc": "是否连续释放集气气泡"
    }
  ],
  "showBench": true,
  "needsTime": true,
  "interactiveToggle": null,
  "camera": [
    3.2,
    3.4,
    5.8
  ],
  "target": [
    0,
    1.85,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "chem-hydrogen-water"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(DrainageGasCollector, manifest, container, options);
}

export const Component = DrainageGasCollector;
export { DrainageGasCollector, Viewport3D };
export default DrainageGasCollector;
