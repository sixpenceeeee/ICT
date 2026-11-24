// 独立 3D 仪器组件入口：移液管 (pipette)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { Pipette } from "./component.js";

export const manifest = {
  "id": "pipette",
  "exportName": "Pipette",
  "zhName": "移液管",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "胖肚移液管，带刻度线",
  "defaults": {
    "volume": 10
  },
  "propsSchema": [
    {
      "key": "volume",
      "type": "number",
      "default": 10,
      "desc": "规格 (mL)"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.57,
    1.215
  ],
  "target": [
    0,
    1.0412,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(Pipette, manifest, container, options);
}

export const Component = Pipette;
export { Pipette, Viewport3D };
export default Pipette;
