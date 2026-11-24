// 独立 3D 仪器组件入口：金属砝码 (brass-weight)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { BrassWeight } from "./component.js";

export const manifest = {
  "id": "brass-weight",
  "exportName": "BrassWeight",
  "zhName": "金属砝码",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": "ws",
  "author": "extracted",
  "description": "带顶盖提钮与克数激光雕刻标签的黄铜实验砝码",
  "defaults": {
    "grams": 100,
    "scale": 1.5
  },
  "propsSchema": [
    {
      "key": "grams",
      "type": "number",
      "default": 100,
      "desc": "砝码质量标注 (g)"
    },
    {
      "key": "scale",
      "type": "number",
      "default": 1.5,
      "desc": "模型比例缩放"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.6,
    2,
    3.6
  ],
  "target": [
    0,
    0.95,
    0
  ],
  "usedInCount": 18,
  "usedInExperiments": [
    "resistance-motion",
    "friction-measure",
    "friction-board",
    "friction-stack",
    "rolling-friction",
    "pulley-work",
    "lever-equilibrium",
    "pulley-comparison",
    "pulley-block",
    "horizontal-fixed",
    "horizontal-moving",
    "pulley-efficiency",
    "lifting-work",
    "balance",
    "pulley",
    "friction",
    "kinetic-energy",
    "high-phys-hooke"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(BrassWeight, manifest, container, options);
}

export const Component = BrassWeight;
export { BrassWeight, Viewport3D };
export default BrassWeight;
