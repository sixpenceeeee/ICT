// 独立 3D 仪器组件入口：原核细菌细胞立体模型 (bio-prokaryote-model)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { BioProkaryoteModel } from "./component.js";

export const manifest = {
  "id": "bio-prokaryote-model",
  "exportName": "BioProkaryoteModel",
  "zhName": "原核细菌细胞立体模型",
  "category": "biology",
  "categoryZh": "生物解剖与显微模型",
  "discipline": "biology",
  "sourceSymbol": "y",
  "author": "extracted",
  "description": "包含荚膜、细胞壁、菌毛、摆动鞭毛、核糖体颗粒与拟核环状 DNA 的原核微生物细胞模型",
  "defaults": {
    "spread": 40,
    "part": 0
  },
  "propsSchema": [
    {
      "key": "spread",
      "type": "number",
      "default": 40,
      "desc": "荚膜细胞壁与拟核展开量"
    }
  ],
  "showBench": false,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2.8,
    5.2,
    10.2
  ],
  "target": [
    0.4,
    2.5,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "bio-prokaryote"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(BioProkaryoteModel, manifest, container, options);
}

export const Component = BioProkaryoteModel;
export { BioProkaryoteModel, Viewport3D };
export default BioProkaryoteModel;
