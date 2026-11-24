// 独立 3D 仪器组件入口：叶片表皮气孔与叶肉剖面模型 (bio-leaf-structure-model)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { BioLeafStructureModel } from "./component.js";

export const manifest = {
  "id": "bio-leaf-structure-model",
  "exportName": "BioLeafStructureModel",
  "zhName": "叶片表皮气孔与叶肉剖面模型",
  "category": "biology",
  "categoryZh": "生物解剖与显微模型",
  "discipline": "biology",
  "sourceSymbol": "y",
  "author": "extracted",
  "description": "精细还原角质层、保卫细胞与气孔、栅栏叶肉、海绵组织与叶脉维管束的叶片切片模型",
  "defaults": {
    "spread": 40,
    "part": 0
  },
  "propsSchema": [
    {
      "key": "spread",
      "type": "number",
      "default": 40,
      "desc": "上下表皮、栅栏海绵组织展开度"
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
    "bio-leaf-structure"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(BioLeafStructureModel, manifest, container, options);
}

export const Component = BioLeafStructureModel;
export { BioLeafStructureModel, Viewport3D };
export default BioLeafStructureModel;
