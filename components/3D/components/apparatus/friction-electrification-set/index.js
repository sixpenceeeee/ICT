// 独立 3D 仪器组件入口：摩擦起电实验组 (friction-electrification-set)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { FrictionElectrificationSet } from "./component.js";

export const manifest = {
  "id": "friction-electrification-set",
  "exportName": "FrictionElectrificationSet",
  "zhName": "摩擦起电实验组",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "玻璃棒、橡胶棒、毛皮、丝绸与验电小球组成的摩擦起电实验组",
  "defaults": {
    "rubbed": true
  },
  "propsSchema": [
    {
      "key": "rubbed",
      "type": "boolean",
      "default": true,
      "desc": "是否已摩擦（显示带电微粒）"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.7527272727272727,
    1.616883116883117,
    1.612987012987013
  ],
  "target": [
    0,
    0.906,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(FrictionElectrificationSet, manifest, container, options);
}

export const Component = FrictionElectrificationSet;
export { FrictionElectrificationSet, Viewport3D };
export default FrictionElectrificationSet;
