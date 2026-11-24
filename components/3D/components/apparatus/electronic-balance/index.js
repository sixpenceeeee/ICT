// 独立 3D 仪器组件入口：精密电子天平 (electronic-balance)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { ElectronicBalance } from "./component.js";

export const manifest = {
  "id": "electronic-balance",
  "exportName": "ElectronicBalance",
  "zhName": "精密电子天平",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": "Gj",
  "author": "extracted",
  "description": "带金属秤盘与 LCD 绿屏数显窗的精密实验电子天平（源自 chem-copper-mass）",
  "defaults": {
    "grams": 108.5
  },
  "propsSchema": [
    {
      "key": "grams",
      "type": "number|string",
      "default": 108.5,
      "desc": "液晶读数克数（传字符串可直接显示自定义字符）"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2.2,
    2.3,
    4
  ],
  "target": [
    0,
    1,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "chem-copper-mass"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(ElectronicBalance, manifest, container, options);
}

export const Component = ElectronicBalance;
export { ElectronicBalance, Viewport3D };
export default ElectronicBalance;
