// 独立 3D 仪器组件入口：滚花刻度旋钮 (knob-wheel)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { KnobWheel } from "./component.js";

export const manifest = {
  "id": "knob-wheel",
  "exportName": "KnobWheel",
  "zhName": "滚花刻度旋钮",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": "rh",
  "author": "extracted",
  "description": "带白色指针刻线的实验调节旋钮",
  "defaults": {
    "color": "#2b3a43",
    "radius": 0.24,
    "axis": "y",
    "index": 0
  },
  "propsSchema": [
    {
      "key": "color",
      "type": "string",
      "default": "#2b3a43",
      "desc": "旋钮外观颜色"
    },
    {
      "key": "radius",
      "type": "number",
      "default": 0.24,
      "desc": "旋钮半径"
    },
    {
      "key": "axis",
      "type": "string",
      "default": "y",
      "desc": "轴向 'y' / 'z'"
    },
    {
      "key": "index",
      "type": "number",
      "default": 0,
      "desc": "刻线索引"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.6,
    2,
    3.6
  ],
  "target": [
    0,
    0.9,
    0
  ],
  "usedInCount": 3,
  "usedInExperiments": [
    "high-phys-resistivity",
    "high-phys-emf",
    "high-phys-interference"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(KnobWheel, manifest, container, options);
}

export const Component = KnobWheel;
export { KnobWheel, Viewport3D };
export default KnobWheel;
