// 独立 3D 仪器组件入口：3D 绝缘外皮导线 (insulated-wire)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { InsulatedWire } from "./component.js";

export const manifest = {
  "id": "insulated-wire",
  "exportName": "InsulatedWire",
  "zhName": "3D 绝缘外皮导线",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": "qt",
  "author": "extracted",
  "description": "带哑光绝缘外皮的平滑弯折样条电路导线",
  "defaults": {
    "points": [
      [
        -0.9,
        0.12,
        0.2
      ],
      [
        -0.2,
        0.32,
        -0.2
      ],
      [
        0.4,
        0.22,
        0.25
      ],
      [
        0.95,
        0.12,
        0
      ]
    ],
    "color": "#263642",
    "radius": 0.027
  },
  "propsSchema": [
    {
      "key": "points",
      "type": "vec3[]",
      "default": [
        [
          -0.9,
          0.12,
          0.2
        ],
        [
          0.95,
          0.12,
          0
        ]
      ],
      "desc": "三维控制点序列"
    },
    {
      "key": "color",
      "type": "string",
      "default": "#263642",
      "desc": "绝缘皮颜色"
    },
    {
      "key": "radius",
      "type": "number",
      "default": 0.027,
      "desc": "线径"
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
  "usedInCount": 4,
  "usedInExperiments": [
    "high-phys-hooke",
    "high-phys-resistivity",
    "high-phys-emf",
    "high-phys-induction"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(InsulatedWire, manifest, container, options);
}

export const Component = InsulatedWire;
export { InsulatedWire, Viewport3D };
export default InsulatedWire;
