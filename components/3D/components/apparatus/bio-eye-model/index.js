// 独立 3D 仪器组件入口：人类眼球与晶状体成像模型 (bio-eye-model)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { BioEyeModel } from "./component.js";

export const manifest = {
  "id": "bio-eye-model",
  "exportName": "BioEyeModel",
  "zhName": "人类眼球与晶状体成像模型",
  "category": "biology",
  "categoryZh": "生物解剖与显微模型",
  "discipline": "biology",
  "sourceSymbol": "y",
  "author": "extracted",
  "description": "高精度人眼解剖模型，含角膜、虹膜、变形晶状体、睫状体悬韧带与视神经",
  "defaults": {
    "spread": 40,
    "part": 0,
    "eyeNear": 0
  },
  "propsSchema": [
    {
      "key": "spread",
      "type": "number",
      "default": 40,
      "desc": "巩膜脉络膜视网膜剖开展开度 (0~100)"
    },
    {
      "key": "eyeNear",
      "type": "number",
      "default": 0,
      "desc": "晶状体近视调节模式 0/1"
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
    "bio-eye"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(BioEyeModel, manifest, container, options);
}

export const Component = BioEyeModel;
export { BioEyeModel, Viewport3D };
export default BioEyeModel;
