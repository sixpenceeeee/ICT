// 独立 3D 仪器组件入口：单摆摆球与摆线组件 (pendulum-bob-assembly)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { PendulumBobAssembly } from "./component.js";

export const manifest = {
  "id": "pendulum-bob-assembly",
  "exportName": "PendulumBobAssembly",
  "zhName": "单摆摆球与摆线组件",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": "q4",
  "author": "extracted",
  "description": "包含悬点、摆线、金属摆球与摆弧参考线的单摆摆锤组件",
  "defaults": {
    "length": 1,
    "angle": 0.25,
    "guide": true,
    "showBob": true
  },
  "propsSchema": [
    {
      "key": "length",
      "type": "number",
      "default": 1,
      "desc": "等效摆长比例"
    },
    {
      "key": "angle",
      "type": "number",
      "default": 0.25,
      "desc": "摆角（弧度）"
    },
    {
      "key": "guide",
      "type": "boolean",
      "default": true,
      "desc": "显示摆动轨迹弧线"
    },
    {
      "key": "showBob",
      "type": "boolean",
      "default": true,
      "desc": "显示金属摆球"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2.5,
    2.6,
    4.5
  ],
  "target": [
    0,
    1.4,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "pendulum"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(PendulumBobAssembly, manifest, container, options);
}

export const Component = PendulumBobAssembly;
export { PendulumBobAssembly, Viewport3D };
export default PendulumBobAssembly;
