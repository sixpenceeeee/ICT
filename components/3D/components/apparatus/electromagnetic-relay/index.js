// 独立 3D 仪器组件入口：电磁继电器 (electromagnetic-relay)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { ElectromagneticRelay } from "./component.js";

export const manifest = {
  "id": "electromagnetic-relay",
  "exportName": "ElectromagneticRelay",
  "zhName": "电磁继电器",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "线圈、衔铁、弹簧与常开/常闭触点组成的电磁继电器",
  "defaults": {
    "energized": true
  },
  "propsSchema": [
    {
      "key": "energized",
      "type": "boolean",
      "default": true,
      "desc": "是否通电吸合"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.44,
    1.215
  ],
  "target": [
    0,
    0.906,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(ElectromagneticRelay, manifest, container, options);
}

export const Component = ElectromagneticRelay;
export { ElectromagneticRelay, Viewport3D };
export default ElectromagneticRelay;
