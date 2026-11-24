// 独立 3D 仪器组件入口：昼夜晨昏线 3D 地球仪球体 (earth-globe)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { EarthGlobe } from "./component.js";

export const manifest = {
  "id": "earth-globe",
  "exportName": "EarthGlobe",
  "zhName": "昼夜晨昏线 3D 地球仪球体",
  "category": "geography",
  "categoryZh": "地理天体与地形模型",
  "discipline": "geography",
  "sourceSymbol": "Gc",
  "author": "extracted",
  "description": "使用真实地球高清纹理、海洋高光、程序云层与大气瑞利散射边缘光环着色器的 3D 地球仪",
  "defaults": {
    "radius": 1.8,
    "light": [
      0.85,
      0.35,
      0.42
    ],
    "daylit": true
  },
  "propsSchema": [
    {
      "key": "radius",
      "type": "number",
      "default": 1.8,
      "desc": "地球球体半径"
    },
    {
      "key": "light",
      "type": "vec3",
      "default": [
        0.85,
        0.35,
        0.42
      ],
      "desc": "太阳平行光照方向向量"
    },
    {
      "key": "daylit",
      "type": "boolean",
      "default": true,
      "desc": "是否开启昼夜晨昏线真实明暗分割"
    }
  ],
  "showBench": false,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0,
    1.8,
    5.4
  ],
  "target": [
    0,
    0,
    0
  ],
  "usedInCount": 3,
  "usedInExperiments": [
    "geo-rotation",
    "geo-seasons",
    "geo-graticule"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(EarthGlobe, manifest, container, options);
}

export const Component = EarthGlobe;
export { EarthGlobe, Viewport3D };
export default EarthGlobe;
