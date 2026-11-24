// 独立 3D 仪器组件入口：光学动态烛焰与光晕 (optical-flame)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { OpticalFlame } from "./component.js";

export const manifest = {
  "id": "optical-flame",
  "exportName": "OpticalFlame",
  "zhName": "光学动态烛焰与光晕",
  "category": "optics",
  "categoryZh": "光学仪器",
  "discipline": "physics",
  "sourceSymbol": "Vw",
  "author": "extracted",
  "description": "带发光精灵、径向光晕与点光源的实时摇曳烛焰组件",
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
    1.35,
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
  return mountApparatus(OpticalFlame, manifest, container, options);
}

export const Component = OpticalFlame;
export { OpticalFlame, Viewport3D };
export default OpticalFlame;
