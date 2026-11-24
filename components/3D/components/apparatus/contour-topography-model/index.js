// 独立 3D 仪器组件入口：等高线山体与地形剖切模型 (contour-topography-model)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { ContourTopographyModel } from "./component.js";

export const manifest = {
  "id": "contour-topography-model",
  "exportName": "ContourTopographyModel",
  "zhName": "等高线山体与地形剖切模型",
  "category": "geography",
  "categoryZh": "地理天体与地形模型",
  "discipline": "geography",
  "sourceSymbol": "LabBench",
  "author": "extracted",
  "description": "含双峰马鞍部山体高程沙盘、立体金色等高线投影与动态剖面切片的综合地理模型",
  "defaults": {
    "level": 500,
    "transect": 0
  },
  "propsSchema": [
    {
      "key": "level",
      "type": "number",
      "default": 500,
      "desc": "等高线高程水准切面 (150~850 m)"
    },
    {
      "key": "transect",
      "type": "number",
      "default": 0,
      "desc": "纵剖面切割坐标偏移 (-90~90)"
    }
  ],
  "showBench": false,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    -0.3,
    4.6,
    12.2
  ],
  "target": [
    0,
    1.1,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "geo-contours"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(ContourTopographyModel, manifest, container, options);
}

export const Component = ContourTopographyModel;
export { ContourTopographyModel, Viewport3D };
export default ContourTopographyModel;
