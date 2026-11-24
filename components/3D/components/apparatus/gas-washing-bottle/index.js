// 独立 3D 仪器组件入口：洗气瓶 (gas-washing-bottle)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { GasWashingBottle } from "./component.js";

export const manifest = {
  "id": "gas-washing-bottle",
  "exportName": "GasWashingBottle",
  "zhName": "洗气瓶",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "双孔塞洗气瓶，长进短出",
  "defaults": {
    "fill": 0.5
  },
  "propsSchema": [
    {
      "key": "fill",
      "type": "number",
      "default": 0.5,
      "desc": "液面高度比例"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.52,
    1.215
  ],
  "target": [
    0,
    0.9892000000000001,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(GasWashingBottle, manifest, container, options);
}

export const Component = GasWashingBottle;
export { GasWashingBottle, Viewport3D };
export default GasWashingBottle;
