// 独立 3D 仪器组件入口：日晷仪 (sundial)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { Sundial } from "./component.js";

export const manifest = {
  "id": "sundial",
  "exportName": "Sundial",
  "zhName": "日晷仪",
  "category": "geography",
  "categoryZh": "地理天体与地形模型",
  "discipline": "geography",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "木石底座+石制圆盘晷面（12时辰刻线）+倾斜铜晷针，shadowAngle 驱动晷面投影线方位",
  "defaults": {
    "shadowAngle": 0.35
  },
  "propsSchema": [
    {
      "key": "shadowAngle",
      "type": "number",
      "default": 0.35,
      "desc": "太阳时角 0~1，驱动晷面暗色投影线的方位角"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.5,
    1.215
  ],
  "target": [
    0,
    0.9684,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(Sundial, manifest, container, options);
}

export const Component = Sundial;
export { Sundial, Viewport3D };
export default Sundial;
