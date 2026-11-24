// 独立 3D 仪器组件入口：力学滑轨小车 (dynamics-cart)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { DynamicsCart } from "./component.js";

export const manifest = {
  "id": "dynamics-cart",
  "exportName": "DynamicsCart",
  "zhName": "力学滑轨小车",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": "hc",
  "author": "extracted",
  "description": "高精度金属导轨小车，可叠加配重、遮光片与风帆模块",
  "defaults": {
    "fan": false,
    "angle": 0,
    "weights": 2,
    "flag": true,
    "travel": 0
  },
  "propsSchema": [
    {
      "key": "fan",
      "type": "boolean",
      "default": false,
      "desc": "是否安装反冲风扇组件"
    },
    {
      "key": "weights",
      "type": "number",
      "default": 2,
      "desc": "车上配重块数量"
    },
    {
      "key": "flag",
      "type": "boolean",
      "default": true,
      "desc": "是否安装光电门挡光片"
    },
    {
      "key": "travel",
      "type": "number",
      "default": 0,
      "desc": "位移距离（控制车轮转动）"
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
    1,
    0
  ],
  "usedInCount": 3,
  "usedInExperiments": [
    "high-phys-ticker",
    "high-phys-newton",
    "high-phys-momentum"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(DynamicsCart, manifest, container, options);
}

export const Component = DynamicsCart;
export { DynamicsCart, Viewport3D };
export default DynamicsCart;
