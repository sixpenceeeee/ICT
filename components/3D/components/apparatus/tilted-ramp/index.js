// 独立 3D 仪器组件入口：可倾角斜面轨道 (tilted-ramp)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { TiltedRamp } from "./component.js";

export const manifest = {
  "id": "tilted-ramp",
  "exportName": "TiltedRamp",
  "zhName": "可倾角斜面轨道",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": "oh",
  "author": "extracted",
  "description": "力学铝合金导轨与卡槽滑道",
  "defaults": {
    "angle": 0.14
  },
  "propsSchema": [
    {
      "key": "angle",
      "type": "number",
      "default": 0.14,
      "desc": "斜面倾角（弧度）"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2.8,
    2.6,
    5.2
  ],
  "target": [
    0,
    1,
    0
  ],
  "usedInCount": 3,
  "usedInExperiments": [
    "high-phys-ticker",
    "high-phys-newton",
    "high-phys-momentum"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(TiltedRamp, manifest, container, options);
}

export const Component = TiltedRamp;
export { TiltedRamp, Viewport3D };
export default TiltedRamp;
