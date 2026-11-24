// 独立 3D 仪器组件入口：人体骨骼模型 (bio-skeleton-model)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { BioSkeletonModel } from "./component.js";

export const manifest = {
  "id": "bio-skeleton-model",
  "exportName": "BioSkeletonModel",
  "zhName": "人体骨骼模型",
  "category": "biology",
  "categoryZh": "生物解剖与显微模型",
  "discipline": "biology",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "1:2站姿人体骨骼：颅骨/15节S弯脊柱/7对肋环+胸骨/骨盆/四肢简化骨段，挂杆底座，总高约0.9m",
  "defaults": {},
  "propsSchema": [],
  "showBench": false,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.8468181818181817,
    2.0064935064935066,
    1.8146103896103893
  ],
  "target": [
    0,
    1.218,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(BioSkeletonModel, manifest, container, options);
}

export const Component = BioSkeletonModel;
export { BioSkeletonModel, Viewport3D };
export default BioSkeletonModel;
