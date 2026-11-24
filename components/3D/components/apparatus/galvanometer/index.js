// 独立 3D 仪器组件入口：灵敏电流计 (galvanometer)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { Galvanometer } from "./component.js";

export const manifest = {
  "id": "galvanometer",
  "exportName": "Galvanometer",
  "zhName": "灵敏电流计",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "零位居中的灵敏电流计，用于电磁感应与微小电流演示",
  "defaults": {
    "value": 0.2
  },
  "propsSchema": [
    {
      "key": "value",
      "type": "number",
      "default": 0.2,
      "desc": "示数（-1~1，正负表示偏转方向）"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.54,
    1.215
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
  return mountApparatus(Galvanometer, manifest, container, options);
}

export const Component = Galvanometer;
export { Galvanometer, Viewport3D };
export default Galvanometer;
