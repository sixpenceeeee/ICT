// 独立 3D 仪器组件入口：血细胞计数板 (hemocytometer)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { Hemocytometer } from "./component.js";

export const manifest = {
  "id": "hemocytometer",
  "exportName": "Hemocytometer",
  "zhName": "血细胞计数板",
  "category": "biology",
  "categoryZh": "生物解剖与显微模型",
  "discipline": "biology",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "带网格的计数板、盖玻片与滴管",
  "defaults": {
    "grid": true
  },
  "propsSchema": [
    {
      "key": "grid",
      "type": "boolean",
      "default": true,
      "desc": "是否显示计数网格"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.6545454545454545,
    1.5233766233766235,
    1.4025974025974026
  ],
  "target": [
    0,
    0.906,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(Hemocytometer, manifest, container, options);
}

export const Component = Hemocytometer;
export { Hemocytometer, Viewport3D };
export default Hemocytometer;
