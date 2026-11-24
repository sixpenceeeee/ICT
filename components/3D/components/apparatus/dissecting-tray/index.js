// 独立 3D 仪器组件入口：解剖盘 (dissecting-tray)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { DissectingTray } from "./component.js";

export const manifest = {
  "id": "dissecting-tray",
  "exportName": "DissectingTray",
  "zhName": "解剖盘",
  "category": "biology",
  "categoryZh": "生物解剖与显微模型",
  "discipline": "biology",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "不锈钢解剖盘与蜡层",
  "defaults": {},
  "propsSchema": [],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.34,
    1.215
  ],
  "target": [
    0,
    0.802,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(DissectingTray, manifest, container, options);
}

export const Component = DissectingTray;
export { DissectingTray, Viewport3D };
export default DissectingTray;
