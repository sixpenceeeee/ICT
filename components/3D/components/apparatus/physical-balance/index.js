// 独立 3D 仪器组件入口：物理天平 (physical-balance)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { PhysicalBalance } from "./component.js";

export const manifest = {
  "id": "physical-balance",
  "exportName": "PhysicalBalance",
  "zhName": "物理天平",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "立柱、等臂横梁、双托盘与指针刻度组成的物理天平",
  "defaults": {
    "mass": 35.4,
    "balanced": true
  },
  "propsSchema": [
    {
      "key": "mass",
      "type": "number",
      "default": 35.4,
      "desc": "称量质量 (g)"
    },
    {
      "key": "balanced",
      "type": "boolean",
      "default": true,
      "desc": "横梁是否平衡"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.7363636363636363,
    1.7712987012987014,
    1.577922077922078
  ],
  "target": [
    0,
    1.0828,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(PhysicalBalance, manifest, container, options);
}

export const Component = PhysicalBalance;
export { PhysicalBalance, Viewport3D };
export default PhysicalBalance;
