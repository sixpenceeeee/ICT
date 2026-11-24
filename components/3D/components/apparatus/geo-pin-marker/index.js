// 独立 3D 仪器组件入口：地球表面经纬度追踪线圈 (geo-pin-marker)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { GeoPinMarker } from "./component.js";

export const manifest = {
  "id": "geo-pin-marker",
  "exportName": "GeoPinMarker",
  "zhName": "地球表面经纬度追踪线圈",
  "category": "geography",
  "categoryZh": "地理天体与地形模型",
  "discipline": "geography",
  "sourceSymbol": "f8",
  "author": "extracted",
  "description": "沿指定经度线与纬度圈生成高亮相交标记的地理空间定位线架",
  "defaults": {
    "lat": 39.9,
    "lon": 116.4,
    "radius": 1.82
  },
  "propsSchema": [
    {
      "key": "lat",
      "type": "number",
      "default": 39.9,
      "desc": "纬度 (-90~90)"
    },
    {
      "key": "lon",
      "type": "number",
      "default": 116.4,
      "desc": "经度 (-180~180)"
    },
    {
      "key": "radius",
      "type": "number",
      "default": 1.82,
      "desc": "球面贴合半径"
    }
  ],
  "showBench": false,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0,
    1.8,
    5.2
  ],
  "target": [
    0,
    0,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "geo-graticule"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(GeoPinMarker, manifest, container, options);
}

export const Component = GeoPinMarker;
export { GeoPinMarker, Viewport3D };
export default GeoPinMarker;
