// 独立 3D 仪器组件入口：连通器 (communicating-vessels)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { CommunicatingVessels } from "./component.js";

export const manifest = {
  "id": "communicating-vessels",
  "exportName": "CommunicatingVessels",
  "zhName": "连通器",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "三种不同形状管体底部连通的连通器，液面自动齐平",
  "defaults": {
    "level": 0.55
  },
  "propsSchema": [
    {
      "key": "level",
      "type": "number",
      "default": 0.55,
      "desc": "液面高度比例 (0.05~0.9)"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.7715454545454543,
    1.8948051948051945,
    1.6533116883116878
  ],
  "target": [
    0,
    1.1764000000000001,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(CommunicatingVessels, manifest, container, options);
}

export const Component = CommunicatingVessels;
export { CommunicatingVessels, Viewport3D };
export default CommunicatingVessels;
