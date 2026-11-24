// 独立 3D 仪器组件入口：小灯泡（2.5V 0.3A） (light-bulb)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { LightBulb } from "./component.js";

export const manifest = {
  "id": "light-bulb",
  "exportName": "LightBulb",
  "zhName": "小灯泡（2.5V 0.3A）",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": "Mg",
  "author": "extracted",
  "description": "带螺纹灯座、玻璃泡壳、动态发热灯丝与发光点光源的小灯泡",
  "defaults": {
    "brightness": 0.85
  },
  "propsSchema": [
    {
      "key": "brightness",
      "type": "number",
      "default": 0.85,
      "desc": "亮度因子 0~1.5"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.9,
    2.3,
    3.8
  ],
  "target": [
    0,
    1.15,
    0
  ],
  "usedInCount": 2,
  "usedInExperiments": [
    "circuit",
    "lamp-power"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(LightBulb, manifest, container, options);
}

export const Component = LightBulb;
export { LightBulb, Viewport3D };
export default LightBulb;
