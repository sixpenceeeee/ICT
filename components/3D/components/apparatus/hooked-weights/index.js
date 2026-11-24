// 独立 3D 仪器组件入口：金属钩码串 (hooked-weights)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { HookedWeights } from "./component.js";

export const manifest = {
  "id": "hooked-weights",
  "exportName": "HookedWeights",
  "zhName": "金属钩码串",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": "fm",
  "author": "extracted",
  "description": "可串联悬挂多个 50g 钩码的竖直挂钩组合件",
  "defaults": {
    "count": 3
  },
  "propsSchema": [
    {
      "key": "count",
      "type": "number",
      "default": 3,
      "desc": "串联钩码个数"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.8,
    2.1,
    3.8
  ],
  "target": [
    0,
    1.2,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "lever"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(HookedWeights, manifest, container, options);
}

export const Component = HookedWeights;
export { HookedWeights, Viewport3D };
export default HookedWeights;
