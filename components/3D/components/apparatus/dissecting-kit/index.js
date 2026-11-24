// 独立 3D 仪器组件入口：解剖器械 (dissecting-kit)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { DissectingKit } from "./component.js";

export const manifest = {
  "id": "dissecting-kit",
  "exportName": "DissectingKit",
  "zhName": "解剖器械",
  "category": "biology",
  "categoryZh": "生物解剖与显微模型",
  "discipline": "biology",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "解剖刀、剪刀、镊子与解剖针",
  "defaults": {},
  "propsSchema": [],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5890909090909091,
    1.361038961038961,
    1.2623376623376623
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
  return mountApparatus(DissectingKit, manifest, container, options);
}

export const Component = DissectingKit;
export { DissectingKit, Viewport3D };
export default DissectingKit;
