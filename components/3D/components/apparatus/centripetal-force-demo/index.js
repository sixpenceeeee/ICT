// 独立 3D 仪器组件入口：向心力演示器 (centripetal-force-demo)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { CentripetalForceDemo } from "./component.js";

export const manifest = {
  "id": "centripetal-force-demo",
  "exportName": "CentripetalForceDemo",
  "zhName": "向心力演示器",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "转盘、两支测力筒、配重球与防护罩组成的向心力演示器",
  "defaults": {
    "speed": 0.6,
    "radius": 0.26
  },
  "propsSchema": [
    {
      "key": "speed",
      "type": "number",
      "default": 0.6,
      "desc": "转速 (0~1)"
    },
    {
      "key": "radius",
      "type": "number",
      "default": 0.26,
      "desc": "旋转半径 (m)"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.6054545454545454,
    1.5766233766233766,
    1.2974025974025973
  ],
  "target": [
    0,
    1.01,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(CentripetalForceDemo, manifest, container, options);
}

export const Component = CentripetalForceDemo;
export { CentripetalForceDemo, Viewport3D };
export default CentripetalForceDemo;
