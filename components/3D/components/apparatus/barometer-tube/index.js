// 独立 3D 仪器组件入口：托里拆利水银柱液柱管 (barometer-tube)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { BarometerTube } from "./component.js";

export const manifest = {
  "id": "barometer-tube",
  "exportName": "BarometerTube",
  "zhName": "托里拆利水银柱液柱管",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": "kw",
  "author": "extracted",
  "description": "支持倾斜变形贴合倾斜气压管斜面的液态金属水银柱模型",
  "defaults": {
    "length": 1.8,
    "angle": 0
  },
  "propsSchema": [
    {
      "key": "length",
      "type": "number",
      "default": 1.8,
      "desc": "液柱高度"
    },
    {
      "key": "angle",
      "type": "number",
      "default": 0,
      "desc": "玻璃管倾斜角（弧度）"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2.2,
    2.6,
    4.2
  ],
  "target": [
    0,
    1.35,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "atmosphere"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(BarometerTube, manifest, container, options);
}

export const Component = BarometerTube;
export { BarometerTube, Viewport3D };
export default BarometerTube;
