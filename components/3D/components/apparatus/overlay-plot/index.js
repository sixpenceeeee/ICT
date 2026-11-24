// 独立 3D 仪器组件入口：HUD 实时二维数据曲线窗 (overlay-plot)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { OverlayPlot } from "./component.js";

export const manifest = {
  "id": "overlay-plot",
  "exportName": "OverlayPlot",
  "zhName": "HUD 实时二维数据曲线窗",
  "category": "common",
  "categoryZh": "实验台、标注与通用原语",
  "discipline": "common",
  "sourceSymbol": "Po",
  "author": "extracted",
  "description": "固定在 3D 视口右上角可折叠的 SVG 实时数据散点与折线面板",
  "defaults": {
    "title": "U - I 伏安特性",
    "axes": [
      "U / V",
      "I / A"
    ],
    "range": [
      0,
      6,
      0,
      0.6
    ],
    "traces": [
      {
        "label": "实测曲线",
        "color": "#7fd1ff",
        "points": [
          [
            0,
            0
          ],
          [
            1.5,
            0.15
          ],
          [
            3,
            0.3
          ],
          [
            4.5,
            0.45
          ],
          [
            6,
            0.6
          ]
        ]
      }
    ]
  },
  "propsSchema": [
    {
      "key": "title",
      "type": "string",
      "default": "U - I 伏安特性",
      "desc": "图表标题"
    },
    {
      "key": "axes",
      "type": "string[]",
      "default": [
        "U / V",
        "I / A"
      ],
      "desc": "[横轴名称, 纵轴名称]"
    },
    {
      "key": "range",
      "type": "number[]",
      "default": [
        0,
        6,
        0,
        0.6
      ],
      "desc": "[xmin, xmax, ymin, ymax]"
    },
    {
      "key": "traces",
      "type": "object[]",
      "default": [],
      "desc": "SVG 曲线/散点序列"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2.2,
    2.4,
    4.2
  ],
  "target": [
    0,
    1,
    0
  ],
  "usedInCount": 10,
  "usedInExperiments": [
    "high-phys-ticker",
    "high-phys-hooke",
    "high-phys-newton",
    "high-phys-energy",
    "high-phys-projectile",
    "high-phys-resistivity",
    "high-phys-emf",
    "high-phys-induction",
    "high-phys-momentum",
    "high-phys-interference"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(OverlayPlot, manifest, container, options);
}

export const Component = OverlayPlot;
export { OverlayPlot, Viewport3D };
export default OverlayPlot;
