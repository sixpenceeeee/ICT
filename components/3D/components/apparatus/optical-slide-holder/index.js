// 独立 3D 仪器组件入口：光具座滚花滑块底座 (optical-slide-holder)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { OpticalSlideHolder } from "./component.js";

export const manifest = {
  "id": "optical-slide-holder",
  "exportName": "OpticalSlideHolder",
  "zhName": "光具座滚花滑块底座",
  "category": "optics",
  "categoryZh": "光学仪器",
  "discipline": "physics",
  "sourceSymbol": "k1",
  "author": "extracted",
  "description": "带滚花微调旋钮与双导轨卡扣的精密光学滑座立柱",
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
      "desc": "位置"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.9,
    2.2,
    3.8
  ],
  "target": [
    0,
    1.1,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "high-phys-interference"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(OpticalSlideHolder, manifest, container, options);
}

export const Component = OpticalSlideHolder;
export { OpticalSlideHolder, Viewport3D };
export default OpticalSlideHolder;
