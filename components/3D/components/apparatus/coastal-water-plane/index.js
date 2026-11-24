// 独立 3D 仪器组件入口：海岸地形与动态波浪海面模型 (coastal-water-plane)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { CoastalWaterPlane } from "./component.js";

export const manifest = {
  "id": "coastal-water-plane",
  "exportName": "CoastalWaterPlane",
  "zhName": "海岸地形与动态波浪海面模型",
  "category": "geography",
  "categoryZh": "地理天体与地形模型",
  "discipline": "geography",
  "sourceSymbol": "ep",
  "author": "extracted",
  "description": "结合陆地植被斜坡、海岸线粒子波形动画与折射水体的地理海岸地貌沙盘模块",
  "defaults": {
    "coast": true,
    "daylight": 1
  },
  "propsSchema": [
    {
      "key": "coast",
      "type": "boolean",
      "default": true,
      "desc": "是否开启海岸波浪粒子与浪花拍岸着色器"
    },
    {
      "key": "daylight",
      "type": "number",
      "default": 1,
      "desc": "昼夜光照强度 0~1"
    }
  ],
  "showBench": false,
  "needsTime": true,
  "interactiveToggle": null,
  "camera": [
    5.5,
    5,
    9.2
  ],
  "target": [
    0,
    0.6,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "geo-breezes"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(CoastalWaterPlane, manifest, container, options);
}

export const Component = CoastalWaterPlane;
export { CoastalWaterPlane, Viewport3D };
export default CoastalWaterPlane;
