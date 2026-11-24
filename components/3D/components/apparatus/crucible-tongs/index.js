// 独立 3D 仪器组件入口：坩埚钳 (crucible-tongs)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { CrucibleTongs } from "./component.js";

export const manifest = {
  "id": "crucible-tongs",
  "exportName": "CrucibleTongs",
  "zhName": "坩埚钳",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "长柄弯爪坩埚钳",
  "defaults": {
    "open": 0.2
  },
  "propsSchema": [
    {
      "key": "open",
      "type": "number",
      "default": 0.2,
      "desc": "钳口张开量 (rad)"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.47,
    1.215
  ],
  "target": [
    0,
    0.9372,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(CrucibleTongs, manifest, container, options);
}

export const Component = CrucibleTongs;
export { CrucibleTongs, Viewport3D };
export default CrucibleTongs;
