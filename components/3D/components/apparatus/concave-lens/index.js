// 独立 3D 仪器组件入口：凹透镜 (concave-lens)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { ConcaveLens } from "./component.js";

export const manifest = {
  "id": "concave-lens",
  "exportName": "ConcaveLens",
  "zhName": "凹透镜",
  "category": "optics",
  "categoryZh": "光学仪器",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "双凹玻璃透镜与黄铜镜架",
  "defaults": {
    "focal": -0.5,
    "showHolder": true
  },
  "propsSchema": [
    {
      "key": "focal",
      "type": "number",
      "default": -0.5,
      "desc": "焦距 (m)，负值表示发散"
    },
    {
      "key": "showHolder",
      "type": "boolean",
      "default": true,
      "desc": "是否显示镜架与底座"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.809181818181818,
    1.9506493506493505,
    1.7339610389610387
  ],
  "target": [
    0,
    1.1972,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(ConcaveLens, manifest, container, options);
}

export const Component = ConcaveLens;
export { ConcaveLens, Viewport3D };
export default ConcaveLens;
