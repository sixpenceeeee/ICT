// 独立 3D 仪器组件入口：经纬网球壳框架（含赤道与南北回归线） (graticule-globe)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { GraticuleGlobe } from "./component.js";

export const manifest = {
  "id": "graticule-globe",
  "exportName": "GraticuleGlobe",
  "zhName": "经纬网球壳框架（含赤道与南北回归线）",
  "category": "geography",
  "categoryZh": "地理天体与地形模型",
  "discipline": "geography",
  "sourceSymbol": "m8",
  "author": "extracted",
  "description": "精确定位赤道（青色）、本初子午线（金色）及每隔 30° 经纬线的三维经纬球笼",
  "defaults": {
    "radius": 1.85,
    "full": true
  },
  "propsSchema": [
    {
      "key": "radius",
      "type": "number",
      "default": 1.85,
      "desc": "球壳经纬网半径"
    },
    {
      "key": "full",
      "type": "boolean",
      "default": true,
      "desc": "true 全经纬网格 / false 仅赤道与回归线"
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
  "usedInCount": 2,
  "usedInExperiments": [
    "geo-rotation",
    "geo-graticule"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(GraticuleGlobe, manifest, container, options);
}

export const Component = GraticuleGlobe;
export { GraticuleGlobe, Viewport3D };
export default GraticuleGlobe;
