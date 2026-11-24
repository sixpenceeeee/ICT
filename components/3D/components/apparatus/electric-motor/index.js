// 独立 3D 仪器组件入口：电动机原理模型 (electric-motor)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { ElectricMotor } from "./component.js";

export const manifest = {
  "id": "electric-motor",
  "exportName": "ElectricMotor",
  "zhName": "电动机原理模型",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "磁极、线圈转子、换向器与电刷组成的直流电动机原理模型",
  "defaults": {
    "running": true,
    "speed": 1
  },
  "propsSchema": [
    {
      "key": "running",
      "type": "boolean",
      "default": true,
      "desc": "是否通电转动"
    },
    {
      "key": "speed",
      "type": "number",
      "default": 1,
      "desc": "转速倍率"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.6545454545454545,
    1.6833766233766236,
    1.4025974025974026
  ],
  "target": [
    0,
    1.0724,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(ElectricMotor, manifest, container, options);
}

export const Component = ElectricMotor;
export { ElectricMotor, Viewport3D };
export default ElectricMotor;
