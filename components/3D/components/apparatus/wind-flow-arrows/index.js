// 独立 3D 仪器组件入口：立体大气环流 / 洋流动态箭头场 (wind-flow-arrows)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { WindFlowArrows } from "./component.js";

export const manifest = {
  "id": "wind-flow-arrows",
  "exportName": "WindFlowArrows",
  "zhName": "立体大气环流 / 洋流动态箭头场",
  "category": "geography",
  "categoryZh": "地理天体与地形模型",
  "discipline": "geography",
  "sourceSymbol": "bi",
  "author": "extracted",
  "description": "沿平滑空间曲线高速推进的 InstancedMesh 大气/热力环流与表深层洋流三维矢流场",
  "defaults": {
    "scale": 1.4,
    "routes": [
      {
        "points": [
          [
            -1.8,
            0.35,
            0.5
          ],
          [
            -0.5,
            0.95,
            0.1
          ],
          [
            0.9,
            0.7,
            -0.3
          ],
          [
            1.9,
            0.2,
            -0.6
          ]
        ],
        "color": "#79d8f0",
        "speed": 0.25
      },
      {
        "points": [
          [
            1.9,
            1.1,
            0.4
          ],
          [
            0.5,
            0.4,
            0.1
          ],
          [
            -0.8,
            0.65,
            -0.2
          ],
          [
            -1.8,
            1.2,
            -0.5
          ]
        ],
        "color": "#ffab70",
        "speed": 0.22
      }
    ]
  },
  "propsSchema": [
    {
      "key": "routes",
      "type": "object[]",
      "default": [],
      "desc": "三维流线数组 [{ points, color, speed }]"
    },
    {
      "key": "scale",
      "type": "number",
      "default": 1.4,
      "desc": "箭矢放大系数"
    }
  ],
  "showBench": false,
  "needsTime": true,
  "interactiveToggle": null,
  "camera": [
    2.4,
    2.8,
    5.2
  ],
  "target": [
    0,
    0.6,
    0
  ],
  "usedInCount": 3,
  "usedInExperiments": [
    "geo-breezes",
    "geo-global-circulation",
    "geo-ocean-currents"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(WindFlowArrows, manifest, container, options);
}

export const Component = WindFlowArrows;
export { WindFlowArrows, Viewport3D };
export default WindFlowArrows;
