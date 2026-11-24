// 独立 3D 仪器组件入口：滚摆金属飞轮转子 (maxwell-flywheel)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { MaxwellFlywheel } from "./component.js";

export const manifest = {
  "id": "maxwell-flywheel",
  "exportName": "MaxwellFlywheel",
  "zhName": "滚摆金属飞轮转子",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": "f9",
  "author": "extracted",
  "description": "含黄铜飞轮盘、轮缘金属圈、三根辐条与贯穿钢轴的滚摆旋转体组件",
  "defaults": {
    "radius": 0.36,
    "axle": 0.032
  },
  "propsSchema": [
    {
      "key": "radius",
      "type": "number",
      "default": 0.36,
      "desc": "铜轮半径"
    },
    {
      "key": "axle",
      "type": "number",
      "default": 0.032,
      "desc": "中心钢轴半径"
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
    1.2,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "maxwell-wheel"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(MaxwellFlywheel, manifest, container, options);
}

export const Component = MaxwellFlywheel;
export { MaxwellFlywheel, Viewport3D };
export default MaxwellFlywheel;
