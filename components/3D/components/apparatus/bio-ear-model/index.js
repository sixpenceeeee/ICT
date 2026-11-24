// 独立 3D 仪器组件入口：人耳外/中/内耳与耳蜗模型 (bio-ear-model)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { BioEarModel } from "./component.js";

export const manifest = {
  "id": "bio-ear-model",
  "exportName": "BioEarModel",
  "zhName": "人耳外/中/内耳与耳蜗模型",
  "category": "biology",
  "categoryZh": "生物解剖与显微模型",
  "discipline": "biology",
  "sourceSymbol": "y",
  "author": "extracted",
  "description": "展现耳廓、外耳道、鼓膜、听小骨链、半规管与螺旋耳蜗的人体听觉解剖模型",
  "defaults": {
    "spread": 35,
    "part": 0
  },
  "propsSchema": [
    {
      "key": "spread",
      "type": "number",
      "default": 35,
      "desc": "耳部解剖结构展开量"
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
    "bio-ear"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(BioEarModel, manifest, container, options);
}

export const Component = BioEarModel;
export { BioEarModel, Viewport3D };
export default BioEarModel;
