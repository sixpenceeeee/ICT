// 独立 3D 仪器组件入口：光学白毛玻璃接收光屏 (optical-screen)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { OpticalScreen } from "./component.js";

export const manifest = {
  "id": "optical-screen",
  "exportName": "OpticalScreen",
  "zhName": "光学白毛玻璃接收光屏",
  "category": "optics",
  "categoryZh": "光学仪器",
  "discipline": "physics",
  "sourceSymbol": "R",
  "author": "extracted",
  "description": "金属槽底座与白雾光屏面构成的成像与色散接收光屏组件",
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
    2.5,
    2.7,
    4.8
  ],
  "target": [
    0,
    1.5,
    0
  ],
  "usedInCount": 2,
  "usedInExperiments": [
    "prism",
    "lens"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(OpticalScreen, manifest, container, options);
}

export const Component = OpticalScreen;
export { OpticalScreen, Viewport3D };
export default OpticalScreen;
