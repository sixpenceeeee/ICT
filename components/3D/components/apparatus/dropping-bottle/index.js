// 独立 3D 仪器组件入口：滴瓶 (dropping-bottle)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { DroppingBottle } from "./component.js";

export const manifest = {
  "id": "dropping-bottle",
  "exportName": "DroppingBottle",
  "zhName": "滴瓶",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "带胶头滴管的棕色滴瓶",
  "defaults": {
    "fill": 0.6
  },
  "propsSchema": [
    {
      "key": "fill",
      "type": "number",
      "default": 0.6,
      "desc": "液面比例 (0~0.85)"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.56,
    1.215
  ],
  "target": [
    0,
    1.0308000000000002,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(DroppingBottle, manifest, container, options);
}

export const Component = DroppingBottle;
export { DroppingBottle, Viewport3D };
export default DroppingBottle;
