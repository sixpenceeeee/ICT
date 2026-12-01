// 独立 3D 仪器组件入口：光学实验烛台与蜡烛 (optical-candle)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { OpticalCandle } from "./component.js";

export const manifest = {
  "id": "optical-candle",
  "exportName": "OpticalCandle",
  "zhName": "光学实验烛台与蜡烛",
  "category": "optics",
  "categoryZh": "光学仪器",
  "discipline": "physics",
  "sourceSymbol": "Yw",
  "author": "extracted",
  "description": "自带黄铜滑块立柱支架、融蜡泪滴蜡柱与摇曳烛焰光源的光学物像实验蜡烛",
  "defaults": {},
  "propsSchema": [
    {
      "key": "at",
      "type": "vec3",
      "default": [
        0,
        0,
        0
      ],
      "desc": "位置偏移"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2.2,
    2.6,
    4.3
  ],
  "target": [
    0,
    1.5,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "lens"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(OpticalCandle, manifest, container, options);
}

export const Component = OpticalCandle;
export { OpticalCandle, Viewport3D };
export default OpticalCandle;
