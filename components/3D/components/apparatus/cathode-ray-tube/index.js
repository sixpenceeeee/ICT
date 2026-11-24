// 独立 3D 仪器组件入口：阴极射线管 (cathode-ray-tube)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { CathodeRayTube } from "./component.js";

export const manifest = {
  "id": "cathode-ray-tube",
  "exportName": "CathodeRayTube",
  "zhName": "阴极射线管",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "带阴极、阳极、偏转线圈与荧光屏的阴极射线管",
  "defaults": {
    "on": true,
    "deflect": 0
  },
  "propsSchema": [
    {
      "key": "on",
      "type": "boolean",
      "default": true,
      "desc": "是否通电"
    },
    {
      "key": "deflect",
      "type": "number",
      "default": 0,
      "desc": "偏转量 (-1~1)"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.7363636363636363,
    1.6512987012987013,
    1.577922077922078
  ],
  "target": [
    0,
    0.958,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(CathodeRayTube, manifest, container, options);
}

export const Component = CathodeRayTube;
export { CathodeRayTube, Viewport3D };
export default CathodeRayTube;
