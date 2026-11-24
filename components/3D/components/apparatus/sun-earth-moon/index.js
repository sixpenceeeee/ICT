// 独立 3D 仪器组件入口：三球仪 (sun-earth-moon)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { SunEarthMoon } from "./component.js";

export const manifest = {
  "id": "sun-earth-moon",
  "exportName": "SunEarthMoon",
  "zhName": "三球仪",
  "category": "geography",
  "categoryZh": "地理天体与地形模型",
  "discipline": "geography",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "太阳、地球、月球与轨道支臂组成的三球仪",
  "defaults": {
    "phase": 0.5
  },
  "propsSchema": [
    {
      "key": "phase",
      "type": "number",
      "default": 0.5,
      "desc": "地球公转相位 (0~1)"
    }
  ],
  "showBench": false,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.9032727272727271,
    2.0902597402597403,
    1.9355844155844155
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
  return mountApparatus(SunEarthMoon, manifest, container, options);
}

export const Component = SunEarthMoon;
export { SunEarthMoon, Viewport3D };
export default SunEarthMoon;
