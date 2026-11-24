// 独立 3D 仪器组件入口：多行精密仪表铭牌 (instrument-sign-plate)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { InstrumentSignPlate } from "./component.js";

export const manifest = {
  "id": "instrument-sign-plate",
  "exportName": "InstrumentSignPlate",
  "zhName": "多行精密仪表铭牌",
  "category": "common",
  "categoryZh": "实验台、标注与通用原语",
  "discipline": "common",
  "sourceSymbol": "Ts",
  "author": "extracted",
  "description": "金属边框+等宽字体的多行高压/电磁仪表铭牌",
  "defaults": {
    "size": [
      1.9,
      0.42
    ],
    "lines": [
      "PRECISION INSTRUMENT",
      "CALIBRATED 1.0%"
    ],
    "rotation": [
      -0.7853981633974483,
      0,
      0
    ]
  },
  "propsSchema": [
    {
      "key": "size",
      "type": "vec2",
      "default": [
        1.9,
        0.42
      ],
      "desc": "牌面尺寸"
    },
    {
      "key": "lines",
      "type": "string[]",
      "default": [
        "PRECISION INSTRUMENT",
        "CALIBRATED 1.0%"
      ],
      "desc": "多行说明内容"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2.2,
    2.2,
    4
  ],
  "target": [
    0,
    1.05,
    0
  ],
  "usedInCount": 9,
  "usedInExperiments": [
    "high-phys-ticker",
    "high-phys-hooke",
    "high-phys-newton",
    "high-phys-energy",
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
  return mountApparatus(InstrumentSignPlate, manifest, container, options);
}

export const Component = InstrumentSignPlate;
export { InstrumentSignPlate, Viewport3D };
export default InstrumentSignPlate;
