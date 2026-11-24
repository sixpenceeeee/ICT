// 独立 3D 仪器组件入口：光学光具座导轨 (optical-bench)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { OpticalBench } from "./component.js";

export const manifest = {
  "id": "optical-bench",
  "exportName": "OpticalBench",
  "zhName": "光学光具座导轨",
  "category": "optics",
  "categoryZh": "光学仪器",
  "discipline": "physics",
  "sourceSymbol": "Ww",
  "author": "extracted",
  "description": "含双平行金属导轨、120cm 高精度黄铜刻度尺与两端调平底座的光学实验光具座",
  "defaults": {},
  "propsSchema": [
    {
      "key": "at",
      "type": "vec3",
      "default": [
        0,
        0,
        0
      ],
      "desc": "位置偏移"
    }
  ],
  "showBench": false,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0,
    2.2,
    7.6
  ],
  "target": [
    0,
    0.35,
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
  return mountApparatus(OpticalBench, manifest, container, options);
}

export const Component = OpticalBench;
export { OpticalBench, Viewport3D };
export default OpticalBench;
