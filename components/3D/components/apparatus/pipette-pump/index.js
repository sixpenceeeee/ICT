// 独立 3D 仪器组件入口：洗耳球 (pipette-pump)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { PipettePump } from "./component.js";

export const manifest = {
  "id": "pipette-pump",
  "exportName": "PipettePump",
  "zhName": "洗耳球",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "橡胶洗耳球，带锥形接口",
  "defaults": {},
  "propsSchema": [],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.46,
    1.215
  ],
  "target": [
    0,
    0.9268000000000001,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(PipettePump, manifest, container, options);
}

export const Component = PipettePump;
export { PipettePump, Viewport3D };
export default PipettePump;
