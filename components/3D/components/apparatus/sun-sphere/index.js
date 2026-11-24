// 独立 3D 仪器组件入口：米粒组织与日冕 3D 太阳模型 (sun-sphere)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { SunSphere } from "./component.js";

export const manifest = {
  "id": "sun-sphere",
  "exportName": "SunSphere",
  "zhName": "米粒组织与日冕 3D 太阳模型",
  "category": "geography",
  "categoryZh": "地理天体与地形模型",
  "discipline": "geography",
  "sourceSymbol": "$x",
  "author": "extracted",
  "description": "程序化太阳对流米粒噪声着色器光球 + 加法混合日冕外晕体积光层",
  "defaults": {
    "size": 1.5
  },
  "propsSchema": [
    {
      "key": "size",
      "type": "number",
      "default": 1.5,
      "desc": "太阳光球半径"
    }
  ],
  "showBench": false,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0,
    1.6,
    5
  ],
  "target": [
    0,
    0,
    0
  ],
  "usedInCount": 2,
  "usedInExperiments": [
    "geo-seasons",
    "geo-moon-phases"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(SunSphere, manifest, container, options);
}

export const Component = SunSphere;
export { SunSphere, Viewport3D };
export default SunSphere;
