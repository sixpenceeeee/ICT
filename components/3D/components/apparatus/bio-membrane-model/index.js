// 独立 3D 仪器组件入口：细胞膜磷脂双分子层流动镶嵌模型 (bio-membrane-model)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { BioMembraneModel } from "./component.js";

export const manifest = {
  "id": "bio-membrane-model",
  "exportName": "BioMembraneModel",
  "zhName": "细胞膜磷脂双分子层流动镶嵌模型",
  "category": "biology",
  "categoryZh": "生物解剖与显微模型",
  "discipline": "biology",
  "sourceSymbol": "y",
  "author": "extracted",
  "description": "包含 400 个磷脂分子疏水尾亲水头、糖链糖被与可横向滑动通道蛋白的生物膜流动模型",
  "defaults": {
    "position": 0,
    "part": 0
  },
  "propsSchema": [
    {
      "key": "position",
      "type": "number",
      "default": 0,
      "desc": "通道载体膜蛋白在双分子层中的横向移动位置 (-80~80)"
    }
  ],
  "showBench": false,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    5,
    5.7,
    11
  ],
  "target": [
    0.3,
    2.45,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "bio-membrane"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(BioMembraneModel, manifest, container, options);
}

export const Component = BioMembraneModel;
export { BioMembraneModel, Viewport3D };
export default BioMembraneModel;
