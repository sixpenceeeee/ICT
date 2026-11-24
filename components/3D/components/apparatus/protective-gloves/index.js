// 独立 3D 仪器组件入口：防护手套 (protective-gloves)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { ProtectiveGloves } from "./component.js";

export const manifest = {
  "id": "protective-gloves",
  "exportName": "ProtectiveGloves",
  "zhName": "防护手套",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "一只自然摊开、一只横转对搭其上的蓝胶乳胶手套，五指用胶囊体",
  "defaults": {},
  "propsSchema": [],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.315,
    1.215
  ],
  "target": [
    0,
    0.776,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(ProtectiveGloves, manifest, container, options);
}

export const Component = ProtectiveGloves;
export { ProtectiveGloves, Viewport3D };
export default ProtectiveGloves;
