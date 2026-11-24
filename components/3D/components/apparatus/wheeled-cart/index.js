// 独立 3D 仪器组件入口：四轮摩擦实验小车 (wheeled-cart)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { WheeledCart } from "./component.js";

export const manifest = {
  "id": "wheeled-cart",
  "exportName": "WheeledCart",
  "zhName": "四轮摩擦实验小车",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": "W5",
  "author": "extracted",
  "description": "可用于斜面滑动、牛顿第一定律惯性演示的四轮小车",
  "defaults": {
    "length": 0.45,
    "width": 0.28,
    "wheelRadius": 0.055,
    "deck": 0.16
  },
  "propsSchema": [
    {
      "key": "length",
      "type": "number",
      "default": 0.45,
      "desc": "车身长度"
    },
    {
      "key": "width",
      "type": "number",
      "default": 0.28,
      "desc": "车身宽度"
    },
    {
      "key": "wheelRadius",
      "type": "number",
      "default": 0.055,
      "desc": "车轮半径"
    },
    {
      "key": "deck",
      "type": "number",
      "default": 0.16,
      "desc": "载物平台高度"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.9,
    2,
    3.6
  ],
  "target": [
    0,
    0.9,
    0
  ],
  "usedInCount": 2,
  "usedInExperiments": [
    "resistance-motion",
    "inertia-cart"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(WheeledCart, manifest, container, options);
}

export const Component = WheeledCart;
export { WheeledCart, Viewport3D };
export default WheeledCart;
