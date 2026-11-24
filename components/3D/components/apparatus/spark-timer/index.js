// 独立 3D 仪器组件入口：电火花计时器 (spark-timer)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { SparkTimer } from "./component.js";

export const manifest = {
  "id": "spark-timer",
  "exportName": "SparkTimer",
  "zhName": "电火花计时器",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "电火花计时器、纸带与放电针组成的打点记录装置",
  "defaults": {
    "dots": 6
  },
  "propsSchema": [
    {
      "key": "dots",
      "type": "number",
      "default": 6,
      "desc": "纸带上的打点个数 (1~14)"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.0636363636363637,
    1.942987012987013,
    2.2792207792207795
  ],
  "target": [
    0,
    0.9372,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(SparkTimer, manifest, container, options);
}

export const Component = SparkTimer;
export { SparkTimer, Viewport3D };
export default SparkTimer;
