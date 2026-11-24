// 独立 3D 仪器组件入口：双缝干涉狭缝光阑 (double-slit-screen)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { DoubleSlitScreen } from "./component.js";

export const manifest = {
  "id": "double-slit-screen",
  "exportName": "DoubleSlitScreen",
  "zhName": "双缝干涉狭缝光阑",
  "category": "optics",
  "categoryZh": "光学仪器",
  "discipline": "physics",
  "sourceSymbol": "_b",
  "author": "extracted",
  "description": "精密金属框架双狭缝光阑与参数铭牌（已归心）",
  "defaults": {
    "separation": 0.2
  },
  "propsSchema": [
    {
      "key": "separation",
      "type": "number",
      "default": 0.2,
      "desc": "双缝间距 (mm)"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2.2,
    2.3,
    4
  ],
  "target": [
    0,
    1.25,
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
  return mountApparatus(DoubleSlitScreen, manifest, container, options);
}

export const Component = DoubleSlitScreen;
export { DoubleSlitScreen, Viewport3D };
export default DoubleSlitScreen;
