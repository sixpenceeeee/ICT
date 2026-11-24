// 独立 3D 仪器组件入口：滤纸 (filter-paper)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { FilterPaper } from "./component.js";

export const manifest = {
  "id": "filter-paper",
  "exportName": "FilterPaper",
  "zhName": "滤纸",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "三张圆形滤纸叠放（微卷曲+十字折痕），旁边一张折成四分之一圆锥待用，过滤实验耗材",
  "defaults": {
    "count": 3,
    "folded": true,
    "radius": 0.115
  },
  "propsSchema": [
    {
      "key": "count",
      "type": "number",
      "default": 3,
      "desc": "叠放张数 1~5"
    },
    {
      "key": "folded",
      "type": "boolean",
      "default": true,
      "desc": "是否附一张折成四分之一圆锥的滤纸"
    },
    {
      "key": "radius",
      "type": "number",
      "default": 0.115,
      "desc": "滤纸半径（米）"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.35,
    1.215
  ],
  "target": [
    0,
    0.8124,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(FilterPaper, manifest, container, options);
}

export const Component = FilterPaper;
export { FilterPaper, Viewport3D };
export default FilterPaper;
