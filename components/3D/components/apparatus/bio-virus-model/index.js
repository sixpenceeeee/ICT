// 独立 3D 仪器组件入口：病毒模型 (bio-virus-model)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { BioVirusModel } from "./component.js";

export const manifest = {
  "id": "bio-virus-model",
  "exportName": "BioVirusModel",
  "zhName": "病毒模型",
  "category": "biology",
  "categoryZh": "生物解剖与显微模型",
  "discipline": "biology",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "T4噬菌体：低段数棱面头部+26粒衣壳珠列+螺旋尾鞘珠列+尾管+六棱基盘与六根两段折尾丝，立于底座",
  "defaults": {},
  "propsSchema": [],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.445,
    1.215
  ],
  "target": [
    0,
    0.9112,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(BioVirusModel, manifest, container, options);
}

export const Component = BioVirusModel;
export { BioVirusModel, Viewport3D };
export default BioVirusModel;
