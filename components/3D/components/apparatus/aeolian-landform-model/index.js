// 独立 3D 仪器组件入口：风蚀地貌模型 (aeolian-landform-model)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { AeolianLandformModel } from "./component.js";

export const manifest = {
  "id": "aeolian-landform-model",
  "exportName": "AeolianLandformModel",
  "zhName": "风蚀地貌模型",
  "category": "geography",
  "categoryZh": "地理天体与地形模型",
  "discipline": "geography",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "黄土底板布风蚀蘑菇（上大下小）、雅丹平行垄槽、新月形沙丘（弧背与两翼），三道红色风矢示主风向",
  "defaults": {
    "windDir": 0
  },
  "propsSchema": [
    {
      "key": "windDir",
      "type": "number",
      "default": 0,
      "desc": "主风风向（弧度，0为沿+x吹，联动风矢/垄槽/沙丘朝向）"
    }
  ],
  "showBench": false,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.9818181818181817,
    1.885064935064935,
    2.103896103896104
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
  return mountApparatus(AeolianLandformModel, manifest, container, options);
}

export const Component = AeolianLandformModel;
export { AeolianLandformModel, Viewport3D };
export default AeolianLandformModel;
