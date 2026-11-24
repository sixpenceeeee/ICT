// 独立 3D 仪器组件入口：螺旋测微器（千分尺） (micrometer)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { Micrometer } from "./component.js";

export const manifest = {
  "id": "micrometer",
  "exportName": "Micrometer",
  "zhName": "螺旋测微器（千分尺）",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": "Cb",
  "author": "extracted",
  "description": "含底座、U 形弓架、测砧、测微螺杆、主尺与可读微分筒刻度的螺旋测微器（已归心）",
  "defaults": {
    "diameter": 0.45
  },
  "propsSchema": [
    {
      "key": "diameter",
      "type": "number",
      "default": 0.45,
      "desc": "被测金属丝直径 (mm)"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2.1,
    2.2,
    3.8
  ],
  "target": [
    0,
    1,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "high-phys-resistivity"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(Micrometer, manifest, container, options);
}

export const Component = Micrometer;
export { Micrometer, Viewport3D };
export default Micrometer;
