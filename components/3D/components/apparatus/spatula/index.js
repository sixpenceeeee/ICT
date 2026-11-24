// 独立 3D 仪器组件入口：药匙 (spatula)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { Spatula } from "./component.js";

export const manifest = {
  "id": "spatula",
  "exportName": "Spatula",
  "zhName": "药匙",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "一端匙一端铲的不锈钢药匙",
  "defaults": {},
  "propsSchema": [],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.32,
    1.215
  ],
  "target": [
    0,
    0.7812,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(Spatula, manifest, container, options);
}

export const Component = Spatula;
export { Spatula, Viewport3D };
export default Spatula;
