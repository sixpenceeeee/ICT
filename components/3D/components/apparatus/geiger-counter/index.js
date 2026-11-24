// 独立 3D 仪器组件入口：盖革计数器 (geiger-counter)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { GeigerCounter } from "./component.js";

export const manifest = {
  "id": "geiger-counter",
  "exportName": "GeigerCounter",
  "zhName": "盖革计数器",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "后仰手持主机带表盘指针、量程旋钮、喇叭孔与计数指示灯，配圆柱铝探棒（端部黄铜环+云母探测窗），编织电缆相连",
  "defaults": {
    "reading": 0.45,
    "cps": 40
  },
  "propsSchema": [
    {
      "key": "reading",
      "type": "number",
      "default": 0.45,
      "desc": "表盘读数 0~1，驱动指针在弧形刻度上偏转"
    },
    {
      "key": "cps",
      "type": "number",
      "default": 40,
      "desc": "计数率，>20 时点亮计数指示灯"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.395,
    1.215
  ],
  "target": [
    0,
    0.8592,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(GeigerCounter, manifest, container, options);
}

export const Component = GeigerCounter;
export { GeigerCounter, Viewport3D };
export default GeigerCounter;
