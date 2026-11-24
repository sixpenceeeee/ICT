// 独立 3D 仪器组件入口：偏振片组 (polarizer-pair)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { PolarizerPair } from "./component.js";

export const manifest = {
  "id": "polarizer-pair",
  "exportName": "PolarizerPair",
  "zhName": "偏振片组",
  "category": "optics",
  "categoryZh": "光学仪器",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "两片可相对旋转的偏振片与刻度盘",
  "defaults": {
    "angle": 0.8
  },
  "propsSchema": [
    {
      "key": "angle",
      "type": "number",
      "default": 0.8,
      "desc": "第二片相对第一片的转角 (rad)"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.8999999999999999,
    1.987142857142857,
    1.9285714285714286
  ],
  "target": [
    0,
    1.1452,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(PolarizerPair, manifest, container, options);
}

export const Component = PolarizerPair;
export { PolarizerPair, Viewport3D };
export default PolarizerPair;
