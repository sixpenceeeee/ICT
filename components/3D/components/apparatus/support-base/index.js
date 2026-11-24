// 独立 3D 仪器组件入口：器材防滑支座 (support-base)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { SupportBase } from "./component.js";

export const manifest = {
  "id": "support-base",
  "exportName": "SupportBase",
  "zhName": "器材防滑支座",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": "yx",
  "author": "extracted",
  "description": "黑色垫脚绝缘防滑滑台支座",
  "defaults": {
    "width": 1
  },
  "propsSchema": [
    {
      "key": "width",
      "type": "number",
      "default": 1,
      "desc": "底座宽度"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.8,
    2,
    3.6
  ],
  "target": [
    0,
    0.9,
    0
  ],
  "usedInCount": 2,
  "usedInExperiments": [
    "pendulum",
    "lever"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(SupportBase, manifest, container, options);
}

export const Component = SupportBase;
export { SupportBase, Viewport3D };
export default SupportBase;
