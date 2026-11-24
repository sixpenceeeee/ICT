// 独立 3D 仪器组件入口：植物细胞三维剖面模型 (plant-cell-model)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { PlantCellModel } from "./component.js";

export const manifest = {
  "id": "plant-cell-model",
  "exportName": "PlantCellModel",
  "zhName": "植物细胞三维剖面模型",
  "category": "biology",
  "categoryZh": "生物解剖与显微模型",
  "discipline": "biology",
  "sourceSymbol": "_p",
  "author": "extracted",
  "description": "含细胞壁、细胞膜、中央大液泡、叶绿体与基粒、线粒体及细胞核的三维解剖模型",
  "defaults": {
    "spread": 45,
    "part": 0
  },
  "propsSchema": [
    {
      "key": "spread",
      "type": "number",
      "default": 45,
      "desc": "细胞器展开量 (0~100)"
    },
    {
      "key": "part",
      "type": "number",
      "default": 0,
      "desc": "观察结构高亮序号 0=全部"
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
    "bio-plant-cell"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(PlantCellModel, manifest, container, options);
}

export const Component = PlantCellModel;
export { PlantCellModel, Viewport3D };
export default PlantCellModel;
