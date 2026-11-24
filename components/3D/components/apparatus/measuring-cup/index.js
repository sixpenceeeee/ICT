// 独立 3D 仪器组件入口：量杯 (measuring-cup)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { MeasuringCup } from "./component.js";

export const manifest = {
  "id": "measuring-cup",
  "exportName": "MeasuringCup",
  "zhName": "量杯",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "带刻度与把手的锥形量杯，可设置液面高度",
  "defaults": {
    "fill": 0.5
  },
  "propsSchema": [
    {
      "key": "fill",
      "type": "number",
      "default": 0.5,
      "desc": "液面高度比例 (0~1)"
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
  return mountApparatus(MeasuringCup, manifest, container, options);
}

export const Component = MeasuringCup;
export { MeasuringCup, Viewport3D };
export default MeasuringCup;
