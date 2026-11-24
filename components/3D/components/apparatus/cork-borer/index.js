// 独立 3D 仪器组件入口：打孔器 (cork-borer)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { CorkBorer } from "./component.js";

export const manifest = {
  "id": "cork-borer",
  "exportName": "CorkBorer",
  "zhName": "打孔器",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "一套三支不同直径的打孔器与手柄",
  "defaults": {},
  "propsSchema": [],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.3900000000000001,
    1.215
  ],
  "target": [
    0,
    0.854,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(CorkBorer, manifest, container, options);
}

export const Component = CorkBorer;
export { CorkBorer, Viewport3D };
export default CorkBorer;
