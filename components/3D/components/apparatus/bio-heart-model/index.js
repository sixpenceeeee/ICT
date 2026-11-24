// 独立 3D 仪器组件入口：人类心脏四腔立体解剖模型 (bio-heart-model)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { BioHeartModel } from "./component.js";

export const manifest = {
  "id": "bio-heart-model",
  "exportName": "BioHeartModel",
  "zhName": "人类心脏四腔立体解剖模型",
  "category": "biology",
  "categoryZh": "生物解剖与显微模型",
  "discipline": "biology",
  "sourceSymbol": "y",
  "author": "extracted",
  "description": "包含左右心房心室、主动脉/肺动脉、瓣膜以及体/肺循环动脉血流粒子动画的心脏立体模型",
  "defaults": {
    "spread": 35,
    "part": 0
  },
  "propsSchema": [
    {
      "key": "spread",
      "type": "number",
      "default": 35,
      "desc": "心房心室前壁展开观察量 (0~100)"
    },
    {
      "key": "part",
      "type": "number",
      "default": 0,
      "desc": "解剖结构焦点 0~6"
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
    "bio-heart"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(BioHeartModel, manifest, container, options);
}

export const Component = BioHeartModel;
export { BioHeartModel, Viewport3D };
export default BioHeartModel;
