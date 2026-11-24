// 独立 3D 仪器组件入口：DNA 双螺旋半保留复制分子模型 (bio-dna-model)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { BioDNAModel } from "./component.js";

export const manifest = {
  "id": "bio-dna-model",
  "exportName": "BioDNAModel",
  "zhName": "DNA 双螺旋半保留复制分子模型",
  "category": "biology",
  "categoryZh": "生物解剖与显微模型",
  "discipline": "biology",
  "sourceSymbol": "y",
  "author": "extracted",
  "description": "展示解旋酶开叉、碱基互补配对（A-T / C-G）与前导/后随链合成的 DNA 立体分子模型",
  "defaults": {
    "stage": 1
  },
  "propsSchema": [
    {
      "key": "stage",
      "type": "number",
      "default": 1,
      "desc": "解旋与配对阶段 0~3"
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
    "bio-dna-replication"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(BioDNAModel, manifest, container, options);
}

export const Component = BioDNAModel;
export { BioDNAModel, Viewport3D };
export default BioDNAModel;
