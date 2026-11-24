// 独立 3D 仪器组件入口：黄铜光学立柱滑块支架 (brass-optical-stand)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { BrassOpticalStand } from "./component.js";

export const manifest = {
  "id": "brass-optical-stand",
  "exportName": "BrassOpticalStand",
  "zhName": "黄铜光学立柱滑块支架",
  "category": "optics",
  "categoryZh": "光学仪器",
  "discipline": "physics",
  "sourceSymbol": "yu",
  "author": "extracted",
  "description": "配滚花锁紧手轮与指示指针的光具座黄铜滑块底座",
  "defaults": {
    "top": 1.4
  },
  "propsSchema": [
    {
      "key": "top",
      "type": "number",
      "default": 1.4,
      "desc": "支杆顶部高度"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2,
    2.2,
    3.8
  ],
  "target": [
    0,
    1.15,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "lens"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(BrassOpticalStand, manifest, container, options);
}

export const Component = BrassOpticalStand;
export { BrassOpticalStand, Viewport3D };
export default BrassOpticalStand;
