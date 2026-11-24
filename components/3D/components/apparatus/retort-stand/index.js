// 独立 3D 仪器组件入口：物理通用铁架台 (retort-stand)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { RetortStand } from "./component.js";

export const manifest = {
  "id": "retort-stand",
  "exportName": "RetortStand",
  "zhName": "物理通用铁架台",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": "Mo",
  "author": "extracted",
  "description": "物理机械与悬挂实验用铸铁底座+不锈钢立柱横臂铁架台",
  "defaults": {
    "height": 2.6,
    "arm": 0.9
  },
  "propsSchema": [
    {
      "key": "height",
      "type": "number",
      "default": 2.6,
      "desc": "竖直立柱高度"
    },
    {
      "key": "arm",
      "type": "number",
      "default": 0.9,
      "desc": "横臂长度"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2.4,
    2.8,
    4.8
  ],
  "target": [
    0.3,
    1.45,
    0
  ],
  "usedInCount": 9,
  "usedInExperiments": [
    "pulley-work",
    "pulley-comparison",
    "pulley-block",
    "atmosphere",
    "pulley-efficiency",
    "lifting-work",
    "buoyancy",
    "pulley",
    "pressure"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(RetortStand, manifest, container, options);
}

export const Component = RetortStand;
export { RetortStand, Viewport3D };
export default RetortStand;
