// 独立 3D 仪器组件入口：伽利略光滑曲面斜面滑道 (galileo-ramp)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { GalileoRamp } from "./component.js";

export const manifest = {
  "id": "galileo-ramp",
  "exportName": "GalileoRamp",
  "zhName": "伽利略光滑曲面斜面滑道",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": "p9",
  "author": "extracted",
  "description": "V 形圆弧对接双斜面的金属曲面重力滚球轨道",
  "defaults": {
    "width": 0.3,
    "thickness": 0.025
  },
  "propsSchema": [
    {
      "key": "width",
      "type": "number",
      "default": 0.3,
      "desc": "滑槽宽度"
    },
    {
      "key": "thickness",
      "type": "number",
      "default": 0.025,
      "desc": "轨壁厚度"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2.4,
    2.3,
    4.2
  ],
  "target": [
    0,
    1.1,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "galileo-incline"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(GalileoRamp, manifest, container, options);
}

export const Component = GalileoRamp;
export { GalileoRamp, Viewport3D };
export default GalileoRamp;
