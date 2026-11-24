// 独立 3D 仪器组件入口：漏斗架 (funnel-rack)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { FunnelRack } from "./component.js";

export const manifest = {
  "id": "funnel-rack",
  "exportName": "FunnelRack",
  "zhName": "漏斗架",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "木质漏斗架，带两层铁圈",
  "defaults": {
    "rings": 2
  },
  "propsSchema": [
    {
      "key": "rings",
      "type": "number",
      "default": 2,
      "desc": "铁圈层数 (1~3)"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.7715454545454543,
    1.8948051948051945,
    1.6533116883116878
  ],
  "target": [
    0,
    1.1764000000000001,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(FunnelRack, manifest, container, options);
}

export const Component = FunnelRack;
export { FunnelRack, Viewport3D };
export default FunnelRack;
