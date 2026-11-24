// 独立 3D 仪器组件入口：膝关节软骨与韧带解剖模型 (bio-joint-model)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { BioJointModel } from "./component.js";

export const manifest = {
  "id": "bio-joint-model",
  "exportName": "BioJointModel",
  "zhName": "膝关节软骨与韧带解剖模型",
  "category": "biology",
  "categoryZh": "生物解剖与显微模型",
  "discipline": "biology",
  "sourceSymbol": "y",
  "author": "extracted",
  "description": "含股骨头、关节窝、关节软骨面、关节囊及十字韧带的可屈曲骨关节解剖模型",
  "defaults": {
    "spread": 25,
    "angle": 15,
    "part": 0
  },
  "propsSchema": [
    {
      "key": "angle",
      "type": "number",
      "default": 15,
      "desc": "膝关节屈曲角度 (0~60°)"
    },
    {
      "key": "spread",
      "type": "number",
      "default": 25,
      "desc": "关节囊剖开展开度"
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
    "bio-joint"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(BioJointModel, manifest, container, options);
}

export const Component = BioJointModel;
export { BioJointModel, Viewport3D };
export default BioJointModel;
