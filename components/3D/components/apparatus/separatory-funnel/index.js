// 独立 3D 仪器组件入口：分液漏斗 (separatory-funnel)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { SeparatoryFunnel } from "./component.js";

export const manifest = {
  "id": "separatory-funnel",
  "exportName": "SeparatoryFunnel",
  "zhName": "分液漏斗",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "梨形分液漏斗，含活塞、顶塞与双层液体",
  "defaults": {
    "layer": 0.5
  },
  "propsSchema": [
    {
      "key": "layer",
      "type": "number",
      "default": 0.5,
      "desc": "下层液体体积比例"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.809181818181818,
    1.9506493506493505,
    1.7339610389610387
  ],
  "target": [
    0,
    1.1972,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(SeparatoryFunnel, manifest, container, options);
}

export const Component = SeparatoryFunnel;
export { SeparatoryFunnel, Viewport3D };
export default SeparatoryFunnel;
