// 独立 3D 仪器组件入口：电能表 (watt-hour-meter)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { WattHourMeter } from "./component.js";

export const manifest = {
  "id": "watt-hour-meter",
  "exportName": "WattHourMeter",
  "zhName": "电能表",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "带透明罩、铝转盘与四位计数窗的家用电能表",
  "defaults": {
    "reading": 1234,
    "spinning": true
  },
  "propsSchema": [
    {
      "key": "reading",
      "type": "number",
      "default": 1234,
      "desc": "计数窗读数 (kW·h)"
    },
    {
      "key": "spinning",
      "type": "boolean",
      "default": true,
      "desc": "转盘是否转动"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.6209999999999999,
    1.6714285714285715,
    1.3307142857142855
  ],
  "target": [
    0,
    1.0932,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(WattHourMeter, manifest, container, options);
}

export const Component = WattHourMeter;
export { WattHourMeter, Viewport3D };
export default WattHourMeter;
