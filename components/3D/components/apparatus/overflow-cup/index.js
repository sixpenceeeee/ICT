// 独立 3D 仪器组件入口：阿基米德玻璃溢水杯 (overflow-cup)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { OverflowCup } from "./component.js";

export const manifest = {
  "id": "overflow-cup",
  "exportName": "OverflowCup",
  "zhName": "阿基米德玻璃溢水杯",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": "jn",
  "author": "extracted",
  "description": "侧壁带金属出水套环与倾斜玻璃溢水导管的阿基米德浮力排水杯（源自 buoyancy）",
  "defaults": {
    "level": 1.4,
    "width": 1.5,
    "height": 1.9
  },
  "propsSchema": [
    {
      "key": "level",
      "type": "number",
      "default": 1.4,
      "desc": "溢流口水面高度"
    },
    {
      "key": "width",
      "type": "number",
      "default": 1.5,
      "desc": "方杯宽度"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2.6,
    2.5,
    4.6
  ],
  "target": [
    0.3,
    1.3,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "buoyancy"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(OverflowCup, manifest, container, options);
}

export const Component = OverflowCup;
export { OverflowCup, Viewport3D };
export default OverflowCup;
