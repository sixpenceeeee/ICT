// 独立 3D 仪器组件入口：pH 计 (ph-meter)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { PhMeter } from "./component.js";

export const manifest = {
  "id": "ph-meter",
  "exportName": "PhMeter",
  "zhName": "pH 计",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "笔式 pH 计（主机、显示屏与复合电极）",
  "defaults": {
    "value": 6.8
  },
  "propsSchema": [
    {
      "key": "value",
      "type": "number",
      "default": 6.8,
      "desc": "pH 读数（<7 显示酸性指示条）"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.57,
    1.215
  ],
  "target": [
    0,
    1.0412,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(PhMeter, manifest, container, options);
}

export const Component = PhMeter;
export { PhMeter, Viewport3D };
export default PhMeter;
