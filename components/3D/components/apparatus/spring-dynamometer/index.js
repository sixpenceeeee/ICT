// 独立 3D 仪器组件入口：弹簧测力计 (spring-dynamometer)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { SpringDynamometer } from "./component.js";

export const manifest = {
  "id": "spring-dynamometer",
  "exportName": "SpringDynamometer",
  "zhName": "弹簧测力计",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": "Bs",
  "author": "extracted",
  "description": "带牛顿刻度面板、动态拉伸螺旋弹簧、红色指示游标、吊环与下挂钩的 3D 弹簧测力计",
  "defaults": {
    "value": 4.5,
    "max": 10
  },
  "propsSchema": [
    {
      "key": "value",
      "type": "number",
      "default": 4.5,
      "desc": "受力示数 (N)"
    },
    {
      "key": "max",
      "type": "number",
      "default": 10,
      "desc": "最大量程 (N)"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2.2,
    2.6,
    4.4
  ],
  "target": [
    0,
    1.35,
    0
  ],
  "usedInCount": 17,
  "usedInExperiments": [
    "friction-measure",
    "friction-board",
    "friction-stack",
    "rolling-friction",
    "action-reaction",
    "pulley-work",
    "lever-equilibrium",
    "pulley-comparison",
    "pulley-block",
    "horizontal-fixed",
    "horizontal-moving",
    "inclined-plane",
    "pulley-efficiency",
    "lifting-work",
    "buoyancy",
    "friction",
    "two-forces"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(SpringDynamometer, manifest, container, options);
}

export const Component = SpringDynamometer;
export { SpringDynamometer, Viewport3D };
export default SpringDynamometer;
