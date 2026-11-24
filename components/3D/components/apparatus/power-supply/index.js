// 独立 3D 仪器组件入口：可调直流学生电源 (power-supply)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { PowerSupply } from "./component.js";

export const manifest = {
  "id": "power-supply",
  "exportName": "PowerSupply",
  "zhName": "可调直流学生电源",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": "Hh",
  "author": "extracted",
  "description": "带数显窗口与红黑可接端子柱的学生用直流电源 / 恒流电源",
  "defaults": {
    "voltage": 6,
    "currentMode": false
  },
  "propsSchema": [
    {
      "key": "voltage",
      "type": "number",
      "default": 6,
      "desc": "输出电压(V)或电流(A)"
    },
    {
      "key": "currentMode",
      "type": "boolean",
      "default": false,
      "desc": "是否为恒流电源模式"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2.2,
    2.2,
    3.8
  ],
  "target": [
    0,
    1.05,
    0
  ],
  "usedInCount": 3,
  "usedInExperiments": [
    "solenoid",
    "circuit",
    "lamp-power"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(PowerSupply, manifest, container, options);
}

export const Component = PowerSupply;
export { PowerSupply, Viewport3D };
export default PowerSupply;
