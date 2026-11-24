// 独立 3D 仪器组件入口：活塞式抽水机 (piston-pump)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { PistonPump } from "./component.js";

export const manifest = {
  "id": "piston-pump",
  "exportName": "PistonPump",
  "zhName": "活塞式抽水机",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "圆筒、活塞、连杆、把手与两个单向阀组成的抽水机模型",
  "defaults": {
    "angle": 0.4,
    "running": true
  },
  "propsSchema": [
    {
      "key": "angle",
      "type": "number",
      "default": 0.4,
      "desc": "把手转角 (rad)"
    },
    {
      "key": "running",
      "type": "boolean",
      "default": true,
      "desc": "是否出水"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.6586363636363636,
    1.7272727272727275,
    1.4113636363636364
  ],
  "target": [
    0,
    1.1139999999999999,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(PistonPump, manifest, container, options);
}

export const Component = PistonPump;
export { PistonPump, Viewport3D };
export default PistonPump;
