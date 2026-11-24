// 独立 3D 仪器组件入口：发光二极管 (led-diode)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { LedDiode } from "./component.js";

export const manifest = {
  "id": "led-diode",
  "exportName": "LedDiode",
  "zhName": "发光二极管",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "透明封装发光二极管（长短脚区分正负），可切换发光颜色",
  "defaults": {
    "lit": true,
    "color": "#ff3b30"
  },
  "propsSchema": [
    {
      "key": "lit",
      "type": "boolean",
      "default": true,
      "desc": "是否发光"
    },
    {
      "key": "color",
      "type": "string",
      "default": "#ff3b30",
      "desc": "封装与发光颜色"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.44,
    1.215
  ],
  "target": [
    0,
    0.906,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(LedDiode, manifest, container, options);
}

export const Component = LedDiode;
export { LedDiode, Viewport3D };
export default LedDiode;
