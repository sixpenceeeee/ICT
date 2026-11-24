// 独立 3D 仪器组件入口：验电器 (electroscope)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { Electroscope } from "./component.js";

export const manifest = {
  "id": "electroscope",
  "exportName": "Electroscope",
  "zhName": "验电器",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "金属球、绝缘塞、黄铜杆与两片金箔组成的验电器，箔片张角随电荷量变化",
  "defaults": {
    "charge": 0.4,
    "grounded": false
  },
  "propsSchema": [
    {
      "key": "charge",
      "type": "number",
      "default": 0.4,
      "desc": "电荷量 (0~1)，决定金箔张角"
    },
    {
      "key": "grounded",
      "type": "boolean",
      "default": false,
      "desc": "是否用导线接地"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5833636363636363,
    1.6155844155844157,
    1.250064935064935
  ],
  "target": [
    0,
    1.0724,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(Electroscope, manifest, container, options);
}

export const Component = Electroscope;
export { Electroscope, Viewport3D };
export default Electroscope;
