// 独立 3D 仪器组件入口：小磁针（指南针） (magnetic-compass)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { MagneticCompass } from "./component.js";

export const manifest = {
  "id": "magnetic-compass",
  "exportName": "MagneticCompass",
  "zhName": "小磁针（指南针）",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": "k",
  "author": "extracted",
  "description": "含黄铜表圈、0°/90°/180°/270° 刻度盘、透明玻璃罩与红 N/蓝 S 菱形磁针的小磁针组件",
  "defaults": {
    "angle": 0.4
  },
  "propsSchema": [
    {
      "key": "angle",
      "type": "number",
      "default": 0.4,
      "desc": "磁针偏转角（弧度）"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.6,
    2.3,
    3.6
  ],
  "target": [
    0,
    0.95,
    0
  ],
  "usedInCount": 2,
  "usedInExperiments": [
    "solenoid",
    "magnet"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(MagneticCompass, manifest, container, options);
}

export const Component = MagneticCompass;
export { MagneticCompass, Viewport3D };
export default MagneticCompass;
