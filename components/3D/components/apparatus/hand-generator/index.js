// 独立 3D 仪器组件入口：手摇发电机 (hand-generator)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { HandGenerator } from "./component.js";

export const manifest = {
  "id": "hand-generator",
  "exportName": "HandGenerator",
  "zhName": "手摇发电机",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "手轮、皮带传动、机身与小灯泡组成的手摇发电机",
  "defaults": {
    "running": true,
    "crank": 0
  },
  "propsSchema": [
    {
      "key": "running",
      "type": "boolean",
      "default": true,
      "desc": "是否发电（点亮小灯泡）"
    },
    {
      "key": "crank",
      "type": "number",
      "default": 0,
      "desc": "手轮转角 (rad)"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.7363636363636363,
    1.7812987012987014,
    1.577922077922078
  ],
  "target": [
    0,
    1.0932,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(HandGenerator, manifest, container, options);
}

export const Component = HandGenerator;
export { HandGenerator, Viewport3D };
export default HandGenerator;
