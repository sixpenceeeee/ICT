// 独立 3D 仪器组件入口：托盘天平 (pan-balance)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { PanBalance } from "./component.js";

export const manifest = {
  "id": "pan-balance",
  "exportName": "PanBalance",
  "zhName": "托盘天平",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": "$f",
  "author": "extracted",
  "description": "完整独立托盘天平：底座、立柱、分度盘指针、横梁平衡螺母、游码标尺与左右金属托盘砝码",
  "defaults": {
    "mass": 120,
    "weights": 120,
    "rider": 0
  },
  "propsSchema": [
    {
      "key": "mass",
      "type": "number",
      "default": 120,
      "desc": "左盘被测物质量 (g)"
    },
    {
      "key": "weights",
      "type": "number",
      "default": 120,
      "desc": "右盘砝码总质量 (g)"
    },
    {
      "key": "rider",
      "type": "number",
      "default": 0,
      "desc": "游码示数 0~5 (g)"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2.8,
    3,
    5.2
  ],
  "target": [
    0,
    1.55,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "balance"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(PanBalance, manifest, container, options);
}

export const Component = PanBalance;
export { PanBalance, Viewport3D };
export default PanBalance;
