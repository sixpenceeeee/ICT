// 独立 3D 仪器组件入口：抽滤瓶 (suction-flask)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { SuctionFlask } from "./component.js";

export const manifest = {
  "id": "suction-flask",
  "exportName": "SuctionFlask",
  "zhName": "抽滤瓶",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "带侧管的锥形抽滤瓶",
  "defaults": {
    "fill": 0.3
  },
  "propsSchema": [
    {
      "key": "fill",
      "type": "number",
      "default": 0.3,
      "desc": "滤液比例 (0~0.7)"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.54,
    1.215
  ],
  "target": [
    0,
    1.01,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(SuctionFlask, manifest, container, options);
}

export const Component = SuctionFlask;
export { SuctionFlask, Viewport3D };
export default SuctionFlask;
