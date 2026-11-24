// 独立 3D 仪器组件入口：土壤标本 (soil-specimens)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { SoilSpecimens } from "./component.js";

export const manifest = {
  "id": "soil-specimens",
  "exportName": "SoilSpecimens",
  "zhName": "土壤标本",
  "category": "geography",
  "categoryZh": "地理天体与地形模型",
  "discipline": "geography",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "五格剖面箱并排砖红壤、红壤、紫色土、黑钙土、水稻土五色土柱，各柱表土到底土分层色带，格底白标签",
  "defaults": {},
  "propsSchema": [],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.365,
    1.215
  ],
  "target": [
    0,
    0.828,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(SoilSpecimens, manifest, container, options);
}

export const Component = SoilSpecimens;
export { SoilSpecimens, Viewport3D };
export default SoilSpecimens;
