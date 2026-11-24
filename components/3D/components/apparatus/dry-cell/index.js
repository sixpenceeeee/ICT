// 独立 3D 仪器组件入口：干电池 (dry-cell)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { DryCell } from "./component.js";

export const manifest = {
  "id": "dry-cell",
  "exportName": "DryCell",
  "zhName": "干电池",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "1.5 V 锌锰干电池（金属帽、正极凸起与红色包皮）",
  "defaults": {
    "voltage": 1.5,
    "showLabel": true
  },
  "propsSchema": [
    {
      "key": "voltage",
      "type": "number",
      "default": 1.5,
      "desc": "标称电压 (V)"
    },
    {
      "key": "showLabel",
      "type": "boolean",
      "default": true,
      "desc": "是否显示白色标签环"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.57,
    1.215
  ],
  "target": [
    0,
    1.0412,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(DryCell, manifest, container, options);
}

export const Component = DryCell;
export { DryCell, Viewport3D };
export default DryCell;
