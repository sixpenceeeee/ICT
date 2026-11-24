// 独立 3D 仪器组件入口：带刻度杠杆横梁 (lever-beam)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { LeverBeam } from "./component.js";

export const manifest = {
  "id": "lever-beam",
  "exportName": "LeverBeam",
  "zhName": "带刻度杠杆横梁",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": "J4",
  "author": "extracted",
  "description": "含等分刻线、左右平衡螺母与挂载挂钩的杠杆横梁组件",
  "defaults": {
    "leftMass": 2,
    "rightMass": 2,
    "leftArm": 0.6,
    "rightArm": 0.6,
    "tilt": 0
  },
  "propsSchema": [
    {
      "key": "leftMass",
      "type": "number",
      "default": 2,
      "desc": "左侧钩码数"
    },
    {
      "key": "rightMass",
      "type": "number",
      "default": 2,
      "desc": "右侧钩码数"
    },
    {
      "key": "leftArm",
      "type": "number",
      "default": 0.6,
      "desc": "左侧力臂"
    },
    {
      "key": "rightArm",
      "type": "number",
      "default": 0.6,
      "desc": "右侧力臂"
    },
    {
      "key": "tilt",
      "type": "number",
      "default": 0,
      "desc": "横梁倾角（弧度）"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2.5,
    2.8,
    4.8
  ],
  "target": [
    0,
    1.7,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "lever"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(LeverBeam, manifest, container, options);
}

export const Component = LeverBeam;
export { LeverBeam, Viewport3D };
export default LeverBeam;
