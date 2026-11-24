// 独立 3D 仪器组件入口：三脚架 (tripod)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { Tripod } from "./component.js";

export const manifest = {
  "id": "tripod",
  "exportName": "Tripod",
  "zhName": "三脚架",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "铁质三脚架",
  "defaults": {
    "height": 0.5
  },
  "propsSchema": [
    {
      "key": "height",
      "type": "number",
      "default": 0.5,
      "desc": "架高 (m)"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.54,
    1.215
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
  return mountApparatus(Tripod, manifest, container, options);
}

export const Component = Tripod;
export { Tripod, Viewport3D };
export default Tripod;
