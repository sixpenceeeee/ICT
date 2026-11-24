// 独立 3D 仪器组件入口：玻璃/注水虹吸弯管 (glass-siphon-tube)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { GlassSiphonTube } from "./component.js";

export const manifest = {
  "id": "glass-siphon-tube",
  "exportName": "GlassSiphonTube",
  "zhName": "玻璃/注水虹吸弯管",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": "Ac",
  "author": "extracted",
  "description": "支持流体压力演示与玻璃管导流双态切换的透明虹吸管",
  "defaults": {
    "points": [
      [
        -0.7,
        0.5,
        0
      ],
      [
        -0.3,
        1.3,
        0
      ],
      [
        0.3,
        1.3,
        0
      ],
      [
        0.7,
        0.2,
        0
      ]
    ],
    "radius": 0.045,
    "glass": true,
    "water": true
  },
  "propsSchema": [
    {
      "key": "glass",
      "type": "boolean",
      "default": true,
      "desc": "半透玻璃外管质感"
    },
    {
      "key": "water",
      "type": "boolean",
      "default": true,
      "desc": "蓝色充水导通状态"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2,
    2.2,
    3.9
  ],
  "target": [
    0,
    1.3,
    0
  ],
  "usedInCount": 3,
  "usedInExperiments": [
    "buoyancy",
    "pressure",
    "vessels"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(GlassSiphonTube, manifest, container, options);
}

export const Component = GlassSiphonTube;
export { GlassSiphonTube, Viewport3D };
export default GlassSiphonTube;
