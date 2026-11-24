// 独立 3D 仪器组件入口：抽水机铜制单向活门阀门 (one-way-check-valve)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { OneWayCheckValve } from "./component.js";

export const manifest = {
  "id": "one-way-check-valve",
  "exportName": "OneWayCheckValve",
  "zhName": "抽水机铜制单向活门阀门",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": "Af",
  "author": "extracted",
  "description": "由黄铜阀座圈与铰接开关阀瓣组成的往复抽水机单向阀芯",
  "defaults": {
    "radius": 0.55,
    "flap": 0.35
  },
  "propsSchema": [
    {
      "key": "radius",
      "type": "number",
      "default": 0.55,
      "desc": "阀体套环半径"
    },
    {
      "key": "flap",
      "type": "number",
      "default": 0.35,
      "desc": "活门片向上冲开高度"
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
    1,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "piston-pump"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(OneWayCheckValve, manifest, container, options);
}

export const Component = OneWayCheckValve;
export { OneWayCheckValve, Viewport3D };
export default OneWayCheckValve;
