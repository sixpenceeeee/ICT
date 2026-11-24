// 独立 3D 仪器组件入口：牛顿管 (newton-tube)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { NewtonTube } from "./component.js";

export const manifest = {
  "id": "newton-tube",
  "exportName": "NewtonTube",
  "zhName": "牛顿管",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "可抽真空的玻璃管，内装羽毛与金属片对比下落",
  "defaults": {
    "vacuum": true,
    "inverted": false
  },
  "propsSchema": [
    {
      "key": "vacuum",
      "type": "boolean",
      "default": true,
      "desc": "是否抽成真空"
    },
    {
      "key": "inverted",
      "type": "boolean",
      "default": false,
      "desc": "是否倒置（物体位于管口）"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.0145454545454544,
    2.016233766233766,
    2.174025974025974
  ],
  "target": [
    0,
    1.062,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(NewtonTube, manifest, container, options);
}

export const Component = NewtonTube;
export { NewtonTube, Viewport3D };
export default NewtonTube;
