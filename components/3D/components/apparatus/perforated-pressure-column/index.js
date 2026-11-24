// 独立 3D 仪器组件入口：侧壁三孔液体压强实验圆筒 (perforated-pressure-column)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { PerforatedPressureColumn } from "./component.js";

export const manifest = {
  "id": "perforated-pressure-column",
  "exportName": "PerforatedPressureColumn",
  "zhName": "侧壁三孔液体压强实验圆筒",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": "D9",
  "author": "extracted",
  "description": "在垂直透明壁板不同深度钻出微孔的帕斯卡液柱侧压射流圆筒挡板（已归心）",
  "defaults": {
    "holes": [
      1.1,
      2.4,
      3.8
    ]
  },
  "propsSchema": [
    {
      "key": "holes",
      "type": "number[]",
      "default": [
        1.1,
        2.4,
        3.8
      ],
      "desc": "不同深度出水微孔高度配列"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    3.2,
    3.2,
    5.8
  ],
  "target": [
    0,
    2.2,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "liquid-pressure-demo"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(PerforatedPressureColumn, manifest, container, options);
}

export const Component = PerforatedPressureColumn;
export { PerforatedPressureColumn, Viewport3D };
export default PerforatedPressureColumn;
