// 独立 3D 仪器组件入口：水循环模型 (water-cycle)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { WaterCycle } from "./component.js";

export const manifest = {
  "id": "water-cycle",
  "exportName": "WaterCycle",
  "zhName": "水循环模型",
  "category": "geography",
  "categoryZh": "地理天体与地形模型",
  "discipline": "geography",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "山地、海洋、云层、降水与径流箭头组成的水循环模型",
  "defaults": {
    "rain": 0.6
  },
  "propsSchema": [
    {
      "key": "rain",
      "type": "number",
      "default": 0.6,
      "desc": "降水强度 (0~1)"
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
  return mountApparatus(WaterCycle, manifest, container, options);
}

export const Component = WaterCycle;
export { WaterCycle, Viewport3D };
export default WaterCycle;
