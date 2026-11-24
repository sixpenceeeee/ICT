// 独立 3D 仪器组件入口：桃花完全花立体解剖模型 (bio-flower-model)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { BioFlowerModel } from "./component.js";

export const manifest = {
  "id": "bio-flower-model",
  "exportName": "BioFlowerModel",
  "zhName": "桃花完全花立体解剖模型",
  "category": "biology",
  "categoryZh": "生物解剖与显微模型",
  "discipline": "biology",
  "sourceSymbol": "y",
  "author": "extracted",
  "description": "带花萼、粉桃花瓣、25枚雄蕊花丝花药与中央雌蕊柱头子房胚珠剖面的被子植物花朵模型",
  "defaults": {
    "spread": 45,
    "part": 0
  },
  "propsSchema": [
    {
      "key": "spread",
      "type": "number",
      "default": 45,
      "desc": "花瓣与花蕊层次展开度 (0~100)"
    }
  ],
  "showBench": false,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    3.4,
    4.9,
    7.3
  ],
  "target": [
    0.3,
    2.45,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "bio-flower"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(BioFlowerModel, manifest, container, options);
}

export const Component = BioFlowerModel;
export { BioFlowerModel, Viewport3D };
export default BioFlowerModel;
