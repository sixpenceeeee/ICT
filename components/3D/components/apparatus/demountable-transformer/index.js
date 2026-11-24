// 独立 3D 仪器组件入口：可拆变压器 (demountable-transformer)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { DemountableTransformer } from "./component.js";

export const manifest = {
  "id": "demountable-transformer",
  "exportName": "DemountableTransformer",
  "zhName": "可拆变压器",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "U 形铁芯可拆、原副线圈匝数可换的变压器模型",
  "defaults": {
    "ratio": 0.6,
    "ac": true
  },
  "propsSchema": [
    {
      "key": "ratio",
      "type": "number",
      "default": 0.6,
      "desc": "副线圈匝数比例 (0~1)"
    },
    {
      "key": "ac",
      "type": "boolean",
      "default": true,
      "desc": "是否接通交流"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.6545454545454545,
    1.6233766233766236,
    1.4025974025974026
  ],
  "target": [
    0,
    1.01,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(DemountableTransformer, manifest, container, options);
}

export const Component = DemountableTransformer;
export { DemountableTransformer, Viewport3D };
export default DemountableTransformer;
