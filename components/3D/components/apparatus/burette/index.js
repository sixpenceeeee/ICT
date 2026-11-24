// 独立 3D 仪器组件入口：酸式滴定管 (burette)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { Burette } from "./component.js";

export const manifest = {
  "id": "burette",
  "exportName": "Burette",
  "zhName": "酸式滴定管",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "带刻度、活塞与尖嘴的酸式滴定管（含滴定管夹）",
  "defaults": {
    "reading": 12.5
  },
  "propsSchema": [
    {
      "key": "reading",
      "type": "number",
      "default": 12.5,
      "desc": "液面读数 (mL)"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.9409090909090908,
    2.146103896103896,
    2.0162337662337664
  ],
  "target": [
    0,
    1.27,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(Burette, manifest, container, options);
}

export const Component = Burette;
export { Burette, Viewport3D };
export default Burette;
