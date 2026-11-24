// 独立 3D 仪器组件入口：直形玻璃冷凝管 (liebig-condenser)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { LiebigCondenser } from "./component.js";

export const manifest = {
  "id": "liebig-condenser",
  "exportName": "LiebigCondenser",
  "zhName": "直形玻璃冷凝管",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": "bM",
  "author": "extracted",
  "description": "双层夹套玻璃冷凝管，含进出水支管、磨口接头与内部冷凝液冷却水着色",
  "defaults": {
    "from": [
      -1.1,
      1.25,
      0
    ],
    "to": [
      1.1,
      0.55,
      0
    ],
    "cooling": true
  },
  "propsSchema": [
    {
      "key": "from",
      "type": "vec3",
      "default": [
        -1.1,
        1.25,
        0
      ],
      "desc": "蒸气入口坐标"
    },
    {
      "key": "to",
      "type": "vec3",
      "default": [
        1.1,
        0.55,
        0
      ],
      "desc": "馏分出口坐标"
    },
    {
      "key": "cooling",
      "type": "boolean",
      "default": true,
      "desc": "是否通入冷凝循环水"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2.4,
    2.4,
    4.3
  ],
  "target": [
    0,
    1.3,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "chem-distillation-apparatus"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(LiebigCondenser, manifest, container, options);
}

export const Component = LiebigCondenser;
export { LiebigCondenser, Viewport3D };
export default LiebigCondenser;
