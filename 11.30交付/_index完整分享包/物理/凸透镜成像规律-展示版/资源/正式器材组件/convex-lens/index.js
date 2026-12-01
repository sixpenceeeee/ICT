// 独立 3D 仪器组件入口：双凸玻璃透镜与镜架 (convex-lens)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { ConvexLens } from "./component.js";

export const manifest = {
  "id": "convex-lens",
  "exportName": "ConvexLens",
  "zhName": "双凸玻璃透镜与镜架",
  "category": "optics",
  "categoryZh": "光学仪器",
  "discipline": "physics",
  "sourceSymbol": "yu",
  "author": "extracted",
  "description": "光学折射玻璃双凸透镜 + 黄铜双环形镜框 + 可升降滑块立柱支架（源自 lens 场景）",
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
      "desc": "空间坐标位置"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2.4,
    2.7,
    4.5
  ],
  "target": [
    0,
    1.5,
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
  return mountApparatus(ConvexLens, manifest, container, options);
}

export const Component = ConvexLens;
export { ConvexLens, Viewport3D };
export default ConvexLens;
