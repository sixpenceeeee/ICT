// 独立 3D 仪器组件入口：肾脏与肾单位立体解剖模型 (bio-kidney-model)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { BioKidneyModel } from "./component.js";

export const manifest = {
  "id": "bio-kidney-model",
  "exportName": "BioKidneyModel",
  "zhName": "肾脏与肾单位立体解剖模型",
  "category": "biology",
  "categoryZh": "生物解剖与显微模型",
  "discipline": "biology",
  "sourceSymbol": "y",
  "author": "extracted",
  "description": "带皮质、髓质肾锥体、肾盂、肾动静脉血管及显微肾小球单位的三维模型",
  "defaults": {
    "spread": 40,
    "part": 0
  },
  "propsSchema": [
    {
      "key": "spread",
      "type": "number",
      "default": 40,
      "desc": "皮质髓质展开度"
    }
  ],
  "showBench": false,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2.8,
    4.1,
    10.2
  ],
  "target": [
    0.3,
    2.45,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "bio-kidney"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(BioKidneyModel, manifest, container, options);
}

export const Component = BioKidneyModel;
export { BioKidneyModel, Viewport3D };
export default BioKidneyModel;
