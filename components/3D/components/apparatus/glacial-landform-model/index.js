// 独立 3D 仪器组件入口：冰川地貌模型 (glacial-landform-model)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { GlacialLandformModel } from "./component.js";

export const manifest = {
  "id": "glacial-landform-model",
  "exportName": "GlacialLandformModel",
  "zhName": "冰川地貌模型",
  "category": "geography",
  "categoryZh": "地理天体与地形模型",
  "discipline": "geography",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "山地底板示U形谷陡壁平底剖面、角峰、冰斗围椅凹地与白色冰川带冰舌，谷缘布冰碛色点",
  "defaults": {},
  "propsSchema": [],
  "showBench": false,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.0227272727272727,
    2.009025974025974,
    2.1915584415584415
  ],
  "target": [
    0,
    1.0464,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(GlacialLandformModel, manifest, container, options);
}

export const Component = GlacialLandformModel;
export { GlacialLandformModel, Viewport3D };
export default GlacialLandformModel;
