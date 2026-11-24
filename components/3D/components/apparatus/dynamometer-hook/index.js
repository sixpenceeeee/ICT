// 独立 3D 仪器组件入口：水平拉力测力计挂钩头 (dynamometer-hook)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { DynamometerHook } from "./component.js";

export const manifest = {
  "id": "dynamometer-hook",
  "exportName": "DynamometerHook",
  "zhName": "水平拉力测力计挂钩头",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": "Cn",
  "author": "extracted",
  "description": "用于水平木块/滑轮匀速拉动实验的卧式弹簧测力计组件",
  "defaults": {
    "value": 4.2,
    "max": 10,
    "direction": 1
  },
  "propsSchema": [
    {
      "key": "value",
      "type": "number",
      "default": 4.2,
      "desc": "拉力示数 (N)"
    },
    {
      "key": "max",
      "type": "number",
      "default": 10,
      "desc": "最大量程 (N)"
    },
    {
      "key": "direction",
      "type": "number",
      "default": 1,
      "desc": "水平拉伸方向（1 或 -1）"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2.4,
    2.2,
    4
  ],
  "target": [
    0.5,
    1,
    0
  ],
  "usedInCount": 5,
  "usedInExperiments": [
    "friction-measure",
    "friction-board",
    "friction-stack",
    "rolling-friction",
    "action-reaction"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(DynamometerHook, manifest, container, options);
}

export const Component = DynamometerHook;
export { DynamometerHook, Viewport3D };
export default DynamometerHook;
