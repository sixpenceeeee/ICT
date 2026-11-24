// 独立 3D 仪器组件入口：电解槽 (electrolysis-cell)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { ElectrolysisCell } from "./component.js";

export const manifest = {
  "id": "electrolysis-cell",
  "exportName": "ElectrolysisCell",
  "zhName": "电解槽",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "玻璃电解槽、两支石墨电极与接线柱",
  "defaults": {
    "powered": true,
    "level": 0.55
  },
  "propsSchema": [
    {
      "key": "powered",
      "type": "boolean",
      "default": true,
      "desc": "是否通电（电极冒气泡）"
    },
    {
      "key": "level",
      "type": "number",
      "default": 0.55,
      "desc": "液面比例 (0~0.75)"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.55,
    1.215
  ],
  "target": [
    0,
    1.0204,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(ElectrolysisCell, manifest, container, options);
}

export const Component = ElectrolysisCell;
export { ElectrolysisCell, Viewport3D };
export default ElectrolysisCell;
