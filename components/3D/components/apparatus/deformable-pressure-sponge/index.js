// 独立 3D 仪器组件入口：压强形变模拟海绵台 (deformable-pressure-sponge)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { DeformablePressureSponge } from "./component.js";

export const manifest = {
  "id": "deformable-pressure-sponge",
  "exportName": "DeformablePressureSponge",
  "zhName": "压强形变模拟海绵台",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": "Jw",
  "author": "extracted",
  "description": "随压块重量和受力面积实时生成真实网格凹陷坑的抗压海绵测试床",
  "defaults": {
    "depth": 0.25,
    "footprint": [
      1.2,
      0.8
    ]
  },
  "propsSchema": [
    {
      "key": "depth",
      "type": "number",
      "default": 0.25,
      "desc": "下陷深度"
    },
    {
      "key": "footprint",
      "type": "vec2",
      "default": [
        1.2,
        0.8
      ],
      "desc": "压块接触面积 [x,z]"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    3,
    2.9,
    5.2
  ],
  "target": [
    0,
    1,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "solid-pressure"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(DeformablePressureSponge, manifest, container, options);
}

export const Component = DeformablePressureSponge;
export { DeformablePressureSponge, Viewport3D };
export default DeformablePressureSponge;
