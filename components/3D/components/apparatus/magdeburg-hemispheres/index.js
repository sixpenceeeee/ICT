// 独立 3D 仪器组件入口：马德堡半球 (magdeburg-hemispheres)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { MagdeburgHemispheres } from "./component.js";

export const manifest = {
  "id": "magdeburg-hemispheres",
  "exportName": "MagdeburgHemispheres",
  "zhName": "马德堡半球",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "一对带拉环的黄铜半球，可演示大气压压合后难以拉开",
  "defaults": {
    "separated": 0.15,
    "pumped": true
  },
  "propsSchema": [
    {
      "key": "separated",
      "type": "number",
      "default": 0.15,
      "desc": "两半球分开距离 (0~0.6)"
    },
    {
      "key": "pumped",
      "type": "boolean",
      "default": true,
      "desc": "是否抽成真空"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.57,
    1.215
  ],
  "target": [
    0,
    1.0412,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(MagdeburgHemispheres, manifest, container, options);
}

export const Component = MagdeburgHemispheres;
export { MagdeburgHemispheres, Viewport3D };
export default MagdeburgHemispheres;
