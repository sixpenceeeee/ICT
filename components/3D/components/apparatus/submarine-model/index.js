// 独立 3D 仪器组件入口：潜水艇模型 (submarine-model)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { SubmarineModel } from "./component.js";

export const manifest = {
  "id": "submarine-model",
  "exportName": "SubmarineModel",
  "zhName": "潜水艇模型",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "艇体、指挥台、水舱与螺旋桨组成的潜水艇模型",
  "defaults": {
    "depth": 0.5,
    "blowing": false
  },
  "propsSchema": [
    {
      "key": "depth",
      "type": "number",
      "default": 0.5,
      "desc": "下潜深度 (0~1)"
    },
    {
      "key": "blowing",
      "type": "boolean",
      "default": false,
      "desc": "是否排水上浮"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.7363636363636363,
    1.6612987012987013,
    1.577922077922078
  ],
  "target": [
    0,
    0.9684,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(SubmarineModel, manifest, container, options);
}

export const Component = SubmarineModel;
export { SubmarineModel, Viewport3D };
export default SubmarineModel;
