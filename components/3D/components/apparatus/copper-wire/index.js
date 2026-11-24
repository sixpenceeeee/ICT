// 独立 3D 仪器组件入口：3D 裸铜连接导线 (copper-wire)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { CopperWire } from "./component.js";

export const manifest = {
  "id": "copper-wire",
  "exportName": "CopperWire",
  "zhName": "3D 裸铜连接导线",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": "or",
  "author": "extracted",
  "description": "沿空间样条控制点平滑弯折的三维铜质电路导线",
  "defaults": {
    "points": [
      [
        -0.9,
        0.15,
        0.2
      ],
      [
        -0.3,
        0.35,
        -0.1
      ],
      [
        0.4,
        0.28,
        0.25
      ],
      [
        0.95,
        0.15,
        0
      ]
    ],
    "color": "#b34837",
    "radius": 0.025
  },
  "propsSchema": [
    {
      "key": "points",
      "type": "vec3[]",
      "default": [
        [
          -0.9,
          0.15,
          0.2
        ],
        [
          0.95,
          0.15,
          0
        ]
      ],
      "desc": "三维控制点序列"
    },
    {
      "key": "color",
      "type": "string",
      "default": "#b34837",
      "desc": "铜线颜色"
    },
    {
      "key": "radius",
      "type": "number",
      "default": 0.025,
      "desc": "导线半径"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2,
    2.1,
    3.8
  ],
  "target": [
    0,
    0.95,
    0
  ],
  "usedInCount": 3,
  "usedInExperiments": [
    "solenoid",
    "circuit",
    "lamp-power"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(CopperWire, manifest, container, options);
}

export const Component = CopperWire;
export { CopperWire, Viewport3D };
export default CopperWire;
