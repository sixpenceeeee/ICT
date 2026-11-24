// 独立 3D 仪器组件入口：坩埚 (crucible)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { Crucible } from "./component.js";

export const manifest = {
  "id": "crucible",
  "exportName": "Crucible",
  "zhName": "坩埚",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "带盖瓷坩埚",
  "defaults": {
    "covered": true
  },
  "propsSchema": [
    {
      "key": "covered",
      "type": "boolean",
      "default": true,
      "desc": "是否加盖"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.4500000000000002,
    1.215
  ],
  "target": [
    0,
    0.9164,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(Crucible, manifest, container, options);
}

export const Component = Crucible;
export { Crucible, Viewport3D };
export default Crucible;
