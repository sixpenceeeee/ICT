// 独立 3D 仪器组件入口：动物细胞三维剖面模型 (animal-cell-model)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { AnimalCellModel } from "./component.js";

export const manifest = {
  "id": "animal-cell-model",
  "exportName": "AnimalCellModel",
  "zhName": "动物细胞三维剖面模型",
  "category": "biology",
  "categoryZh": "生物解剖与显微模型",
  "discipline": "biology",
  "sourceSymbol": "_p",
  "author": "extracted",
  "description": "含细胞膜、线粒体双膜嵴、细胞核核仁与内质网核糖体系统的高精动物细胞模型",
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
      "desc": "聚焦结构索引 0~5"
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
    "bio-animal-cell"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(AnimalCellModel, manifest, container, options);
}

export const Component = AnimalCellModel;
export { AnimalCellModel, Viewport3D };
export default AnimalCellModel;
