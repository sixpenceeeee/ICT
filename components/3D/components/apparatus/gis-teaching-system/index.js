// 独立 3D 仪器组件入口：GIS教学系统 (gis-teaching-system)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { GisTeachingSystem } from "./component.js";

export const manifest = {
  "id": "gis-teaching-system",
  "exportName": "GisTeachingSystem",
  "zhName": "GIS教学系统",
  "category": "geography",
  "categoryZh": "地理天体与地形模型",
  "discipline": "geography",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "桌面工作站：显示器屏幕叠合底图/等高线层/道路层三层地图+侧边图层面板绿棕红三色标点亮状态+主机箱（电源键/指示灯/散热栅）+键盘+鼠标连线",
  "defaults": {
    "layer": "all"
  },
  "propsSchema": [
    {
      "key": "layer",
      "type": "string",
      "default": "all",
      "desc": "图层组合：basemap 仅底图 / contour 底图+等高线 / road 底图+道路 / all 全部，默认 all"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.8181818181818181,
    1.8392207792207793,
    1.7532467532467533
  ],
  "target": [
    0,
    1.0724,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(GisTeachingSystem, manifest, container, options);
}

export const Component = GisTeachingSystem;
export { GisTeachingSystem, Viewport3D };
export default GisTeachingSystem;
