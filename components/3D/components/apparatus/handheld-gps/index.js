// 独立 3D 仪器组件入口：手持GPS接收机 (handheld-gps)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { HandheldGps } from "./component.js";

export const manifest = {
  "id": "handheld-gps",
  "exportName": "HandheldGps",
  "zhName": "手持GPS接收机",
  "category": "geography",
  "categoryZh": "地理天体与地形模型",
  "discipline": "geography",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "灰黄双色壳手持机：液晶屏（经纬度/海拔读数条+6格卫星信号条）+十字方向键+红绿功能键+顶部螺旋天线+腕带垂环，satellites 驱动信号格点亮数与读数明暗（0 为搜索态）",
  "defaults": {
    "satellites": 5
  },
  "propsSchema": [
    {
      "key": "satellites",
      "type": "number",
      "default": 5,
      "desc": "锁定卫星数 0~8，驱动屏上信号格与读数显示"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.415,
    1.215
  ],
  "target": [
    0,
    0.88,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(HandheldGps, manifest, container, options);
}

export const Component = HandheldGps;
export { HandheldGps, Viewport3D };
export default HandheldGps;
