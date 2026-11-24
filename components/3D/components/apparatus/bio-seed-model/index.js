// 独立 3D 仪器组件入口：种子结构模型 (bio-seed-model)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { BioSeedModel } from "./component.js";

export const manifest = {
  "id": "bio-seed-model",
  "exportName": "BioSeedModel",
  "zhName": "种子结构模型",
  "category": "biology",
  "categoryZh": "生物解剖与显微模型",
  "discipline": "biology",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "放大豆科种子：种皮/两片子叶/胚芽胚轴胚根着色区分，木托碟+图例色点，cutaway 切换闭合/剖面",
  "defaults": {
    "cutaway": true
  },
  "propsSchema": [
    {
      "key": "cutaway",
      "type": "boolean",
      "default": true,
      "desc": "true 剖面示胚结构 / false 闭合整豆"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.42,
    1.215
  ],
  "target": [
    0,
    0.8852,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(BioSeedModel, manifest, container, options);
}

export const Component = BioSeedModel;
export { BioSeedModel, Viewport3D };
export default BioSeedModel;
