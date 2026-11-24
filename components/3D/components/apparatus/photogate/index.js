// 独立 3D 仪器组件入口：光电门 (photogate)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { Photogate } from "./component.js";

export const manifest = {
  "id": "photogate",
  "exportName": "Photogate",
  "zhName": "光电门",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "U 形光电门（红外发射/接收对管）、立柱与底座",
  "defaults": {
    "blocked": false
  },
  "propsSchema": [
    {
      "key": "blocked",
      "type": "boolean",
      "default": false,
      "desc": "是否遮光（指示灯由绿转红）"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.6962727272727272,
    1.7831168831168833,
    1.4920129870129868
  ],
  "target": [
    0,
    1.1348,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(Photogate, manifest, container, options);
}

export const Component = Photogate;
export { Photogate, Viewport3D };
export default Photogate;
