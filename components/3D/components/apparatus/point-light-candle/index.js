// 独立 3D 仪器组件入口：针孔/折射点光源蜡烛 (point-light-candle)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { PointLightCandle } from "./component.js";

export const manifest = {
  "id": "point-light-candle",
  "exportName": "PointLightCandle",
  "zhName": "针孔/折射点光源蜡烛",
  "category": "optics",
  "categoryZh": "光学仪器",
  "discipline": "physics",
  "sourceSymbol": "mm",
  "author": "extracted",
  "description": "紧凑桌面蜡烛光源体，含底座与点光源发光焰尖",
  "defaults": {
    "height": 1.1
  },
  "propsSchema": [
    {
      "key": "height",
      "type": "number",
      "default": 1.1,
      "desc": "光源中心高度"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.8,
    2.2,
    3.8
  ],
  "target": [
    0,
    1.25,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(PointLightCandle, manifest, container, options);
}

export const Component = PointLightCandle;
export { PointLightCandle, Viewport3D };
export default PointLightCandle;
