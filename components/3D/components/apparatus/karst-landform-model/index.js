// 独立 3D 仪器组件入口：喀斯特地貌模型 (karst-landform-model)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { KarstLandformModel } from "./component.js";

export const manifest = {
  "id": "karst-landform-model",
  "exportName": "KarstLandformModel",
  "zhName": "喀斯特地貌模型",
  "category": "geography",
  "categoryZh": "地理天体与地形模型",
  "discipline": "geography",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "灰岩底座峰林石柱成排，前部剖开溶洞示石钟乳、石笋、石柱与地下暗河蓝色带",
  "defaults": {
    "cut": true
  },
  "propsSchema": [
    {
      "key": "cut",
      "type": "boolean",
      "default": true,
      "desc": "是否显示溶洞剖面（否时为完整灰岩）"
    }
  ],
  "showBench": false,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.9818181818181817,
    2.000064935064935,
    2.103896103896104
  ],
  "target": [
    0,
    1.0776,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(KarstLandformModel, manifest, container, options);
}

export const Component = KarstLandformModel;
export { KarstLandformModel, Viewport3D };
export default KarstLandformModel;
