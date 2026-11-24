// 独立 3D 仪器组件入口：游标卡尺 (vernier-caliper)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { VernierCaliper } from "./component.js";

export const manifest = {
  "id": "vernier-caliper",
  "exportName": "VernierCaliper",
  "zhName": "游标卡尺",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "主尺、游标、内外量爪与深度尺组成的 0.1 mm 游标卡尺",
  "defaults": {
    "reading": 2.46
  },
  "propsSchema": [
    {
      "key": "reading",
      "type": "number",
      "default": 2.46,
      "desc": "读数 (mm)，驱动游标尺整体平移"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.4318181818181817,
    2.2636363636363637,
    3.068181818181818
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
  return mountApparatus(VernierCaliper, manifest, container, options);
}

export const Component = VernierCaliper;
export { VernierCaliper, Viewport3D };
export default VernierCaliper;
