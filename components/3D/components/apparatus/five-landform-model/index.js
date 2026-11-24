// 独立 3D 仪器组件入口：五种地形模型 (five-landform-model)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { FiveLandformModel } from "./component.js";

export const manifest = {
  "id": "five-landform-model",
  "exportName": "FiveLandformModel",
  "zhName": "五种地形模型",
  "category": "geography",
  "categoryZh": "地理天体与地形模型",
  "discipline": "geography",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "长条底板并排山地尖峰、高原平顶陡崖、盆地周高中低、平原河曲、丘陵缓丘五块微缩地形，各带黄铜立牌",
  "defaults": {},
  "propsSchema": [],
  "showBench": false,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.1454545454545453,
    2.040909090909091,
    2.4545454545454546
  ],
  "target": [
    0,
    0.958,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(FiveLandformModel, manifest, container, options);
}

export const Component = FiveLandformModel;
export { FiveLandformModel, Viewport3D };
export default FiveLandformModel;
