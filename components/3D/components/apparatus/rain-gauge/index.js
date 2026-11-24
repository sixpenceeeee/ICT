// 独立 3D 仪器组件入口：雨量筒 (rain-gauge)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { RainGauge } from "./component.js";

export const manifest = {
  "id": "rain-gauge",
  "exportName": "RainGauge",
  "zhName": "雨量筒",
  "category": "geography",
  "categoryZh": "地理天体与地形模型",
  "discipline": "geography",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "铸铁底座+金属圆筒+顶部承水漏斗（带滤网），配套刻度玻璃量杯置于座侧，量杯水位随降水变化",
  "defaults": {
    "rainfall": 0.35
  },
  "propsSchema": [
    {
      "key": "rainfall",
      "type": "number",
      "default": 0.35,
      "desc": "降水量 0~1，驱动量杯水位与五道刻线的对应关系"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.52,
    1.215
  ],
  "target": [
    0,
    0.9892000000000001,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(RainGauge, manifest, container, options);
}

export const Component = RainGauge;
export { RainGauge, Viewport3D };
export default RainGauge;
