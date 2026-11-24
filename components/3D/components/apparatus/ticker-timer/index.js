// 独立 3D 仪器组件入口：电磁打点计时器与纸带 (ticker-timer)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { TickerTimer } from "./component.js";

export const manifest = {
  "id": "ticker-timer",
  "exportName": "TickerTimer",
  "zhName": "电磁打点计时器与纸带",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": "mb",
  "author": "extracted",
  "description": "包含电磁打点计时器机身、限位框、铭牌及纸带点迹的完整计时组件（源自 high-phys-ticker）",
  "defaults": {
    "points": [
      0.05,
      0.12,
      0.22,
      0.35,
      0.51,
      0.7
    ]
  },
  "propsSchema": [
    {
      "key": "points",
      "type": "number[]",
      "default": [
        0.05,
        0.12,
        0.22,
        0.35,
        0.51,
        0.7
      ],
      "desc": "打点序列归一化位置"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2.6,
    2.3,
    4.4
  ],
  "target": [
    0,
    0.95,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "high-phys-ticker"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(TickerTimer, manifest, container, options);
}

export const Component = TickerTimer;
export { TickerTimer, Viewport3D };
export default TickerTimer;
