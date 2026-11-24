// 独立 3D 仪器组件入口：火山模型 (volcano)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { Volcano } from "./component.js";

export const manifest = {
  "id": "volcano",
  "exportName": "Volcano",
  "zhName": "火山模型",
  "category": "geography",
  "categoryZh": "地理天体与地形模型",
  "discipline": "geography",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "火山锥、火山口、岩浆流与喷发烟柱",
  "defaults": {
    "eruption": 0.6
  },
  "propsSchema": [
    {
      "key": "eruption",
      "type": "number",
      "default": 0.6,
      "desc": "喷发强度 (0~1)"
    }
  ],
  "showBench": false,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.08,
    2.258571428571429,
    2.3142857142857145
  ],
  "target": [
    0,
    1.2492,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(Volcano, manifest, container, options);
}

export const Component = Volcano;
export { Volcano, Viewport3D };
export default Volcano;
