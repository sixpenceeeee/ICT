// 独立 3D 仪器组件入口：滑轮组件（定/动滑轮） (pulley)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { Pulley } from "./component.js";

export const manifest = {
  "id": "pulley",
  "exportName": "Pulley",
  "zhName": "滑轮组件（定/动滑轮）",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": "gu",
  "author": "extracted",
  "description": "带金属轮槽与框架轴孔的 3D 滑轮组件",
  "defaults": {
    "angle": 0.4,
    "horizontal": false,
    "moving": false
  },
  "propsSchema": [
    {
      "key": "angle",
      "type": "number",
      "default": 0.4,
      "desc": "轮盘转动角"
    },
    {
      "key": "horizontal",
      "type": "boolean",
      "default": false,
      "desc": "是否水平放置"
    },
    {
      "key": "moving",
      "type": "boolean",
      "default": false,
      "desc": "动滑轮双挂钩模式"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2,
    2.2,
    3.8
  ],
  "target": [
    0,
    1.15,
    0
  ],
  "usedInCount": 3,
  "usedInExperiments": [
    "pulley-block",
    "horizontal-fixed",
    "horizontal-moving"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(Pulley, manifest, container, options);
}

export const Component = Pulley;
export { Pulley, Viewport3D };
export default Pulley;
