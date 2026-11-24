// 独立 3D 仪器组件入口：圆底蒸馏烧瓶 (distillation-flask)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { DistillationFlask } from "./component.js";

export const manifest = {
  "id": "distillation-flask",
  "exportName": "DistillationFlask",
  "zhName": "圆底蒸馏烧瓶",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": "g5",
  "author": "extracted",
  "description": "含沸石与溶液的球底长颈蒸馏烧瓶",
  "defaults": {
    "fill": 0.55
  },
  "propsSchema": [
    {
      "key": "fill",
      "type": "number",
      "default": 0.55,
      "desc": "液体充盈度 0~1"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2.1,
    2.4,
    4.2
  ],
  "target": [
    0,
    1.4,
    0
  ],
  "usedInCount": 2,
  "usedInExperiments": [
    "chem-simple-distillation",
    "chem-distillation-apparatus"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(DistillationFlask, manifest, container, options);
}

export const Component = DistillationFlask;
export { DistillationFlask, Viewport3D };
export default DistillationFlask;
