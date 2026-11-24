// 独立 3D 仪器组件入口：光学等边三棱镜与载物台 (triangular-prism)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { TriangularPrism } from "./component.js";

export const manifest = {
  "id": "triangular-prism",
  "exportName": "TriangularPrism",
  "zhName": "光学等边三棱镜与载物台",
  "category": "optics",
  "categoryZh": "光学仪器",
  "discipline": "physics",
  "sourceSymbol": "R",
  "author": "extracted",
  "description": "色散折射透明等边三角形玻璃三棱镜与精密旋台底座（源自 prism 场景）",
  "defaults": {
    "ior": 1.52
  },
  "propsSchema": [
    {
      "key": "ior",
      "type": "number",
      "default": 1.52,
      "desc": "玻璃折射率（默认冕牌玻璃 1.52）"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2.7,
    2.8,
    4.9
  ],
  "target": [
    0,
    1.55,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "prism"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(TriangularPrism, manifest, container, options);
}

export const Component = TriangularPrism;
export { TriangularPrism, Viewport3D };
export default TriangularPrism;
