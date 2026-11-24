// 独立 3D 仪器组件入口：石棉网与加热金属垫圈 (wire-gauze-ring)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { WireGauzeRing } from "./component.js";

export const manifest = {
  "id": "wire-gauze-ring",
  "exportName": "WireGauzeRing",
  "zhName": "石棉网与加热金属垫圈",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": "D5",
  "author": "extracted",
  "description": "使烧瓶/烧杯底部受热均匀的耐热衬垫圈",
  "defaults": {
    "radius": 0.7
  },
  "propsSchema": [
    {
      "key": "radius",
      "type": "number",
      "default": 0.7,
      "desc": "石棉网圆盘半径"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.8,
    2.1,
    3.8
  ],
  "target": [
    0,
    0.9,
    0
  ],
  "usedInCount": 2,
  "usedInExperiments": [
    "chem-water-smoke",
    "chem-copper-mass"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(WireGauzeRing, manifest, container, options);
}

export const Component = WireGauzeRing;
export { WireGauzeRing, Viewport3D };
export default WireGauzeRing;
