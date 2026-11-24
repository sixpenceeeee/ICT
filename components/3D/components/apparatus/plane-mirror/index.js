// 独立 3D 仪器组件入口：半透平面玻璃镜 (plane-mirror)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { PlaneMirror } from "./component.js";

export const manifest = {
  "id": "plane-mirror",
  "exportName": "PlaneMirror",
  "zhName": "半透平面玻璃镜",
  "category": "optics",
  "categoryZh": "光学仪器",
  "discipline": "physics",
  "sourceSymbol": "R",
  "author": "extracted",
  "description": "光学成像实验专用半透明镀膜玻璃板与木质立柱固定架（源自 mirror 场景）",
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
    2.8,
    2.9,
    4.8
  ],
  "target": [
    0,
    1.5,
    0
  ],
  "usedInCount": 2,
  "usedInExperiments": [
    "mirror-3d",
    "mirror"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(PlaneMirror, manifest, container, options);
}

export const Component = PlaneMirror;
export { PlaneMirror, Viewport3D };
export default PlaneMirror;
