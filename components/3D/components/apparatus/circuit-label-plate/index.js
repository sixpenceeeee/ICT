// 独立 3D 仪器组件入口：电路器件铭牌标签 (circuit-label-plate)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { CircuitLabelPlate } from "./component.js";

export const manifest = {
  "id": "circuit-label-plate",
  "exportName": "CircuitLabelPlate",
  "zhName": "电路器件铭牌标签",
  "category": "common",
  "categoryZh": "实验台、标注与通用原语",
  "discipline": "common",
  "sourceSymbol": "Cc",
  "author": "extracted",
  "description": "贴于电学仪器前壁或台面的规格参数标签牌",
  "defaults": {
    "text": "R = 10 Ω",
    "width": 1,
    "height": 0.24,
    "color": "#dfdfce"
  },
  "propsSchema": [
    {
      "key": "text",
      "type": "string",
      "default": "R = 10 Ω",
      "desc": "参数铭牌文字"
    },
    {
      "key": "width",
      "type": "number",
      "default": 1,
      "desc": "宽度"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.8,
    2,
    3.6
  ],
  "target": [
    0,
    1,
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
  return mountApparatus(CircuitLabelPlate, manifest, container, options);
}

export const Component = CircuitLabelPlate;
export { CircuitLabelPlate, Viewport3D };
export default CircuitLabelPlate;
