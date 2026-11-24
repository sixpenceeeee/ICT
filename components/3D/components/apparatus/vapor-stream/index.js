// 独立 3D 仪器组件入口：蒸馏蒸气定向流动微粒 (vapor-stream)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { VaporStream } from "./component.js";

export const manifest = {
  "id": "vapor-stream",
  "exportName": "VaporStream",
  "zhName": "蒸馏蒸气定向流动微粒",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": "su",
  "author": "extracted",
  "description": "表示蒸馏水蒸气或气体顺管路输送的白雾流场颗粒",
  "defaults": {
    "from": [
      -1,
      0.9,
      0
    ],
    "to": [
      1,
      0.9,
      0
    ],
    "active": true,
    "count": 10
  },
  "propsSchema": [
    {
      "key": "from",
      "type": "vec3",
      "default": [
        -1,
        0.9,
        0
      ],
      "desc": "起点"
    },
    {
      "key": "to",
      "type": "vec3",
      "default": [
        1,
        0.9,
        0
      ],
      "desc": "终点"
    },
    {
      "key": "active",
      "type": "boolean",
      "default": true,
      "desc": "是否开启流动"
    }
  ],
  "showBench": true,
  "needsTime": true,
  "interactiveToggle": null,
  "camera": [
    2.1,
    2.4,
    4.1
  ],
  "target": [
    0,
    1.35,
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
  return mountApparatus(VaporStream, manifest, container, options);
}

export const Component = VaporStream;
export { VaporStream, Viewport3D };
export default VaporStream;
