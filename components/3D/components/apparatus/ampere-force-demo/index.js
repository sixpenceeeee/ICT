// 独立 3D 仪器组件入口：安培力演示仪 (ampere-force-demo)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { AmpereForceDemo } from "./component.js";

export const manifest = {
  "id": "ampere-force-demo",
  "exportName": "AmpereForceDemo",
  "zhName": "安培力演示仪",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "蹄形磁铁、铜导轨与可滚动导体棒组成的安培力演示装置",
  "defaults": {
    "current": 0.6,
    "field": true
  },
  "propsSchema": [
    {
      "key": "current",
      "type": "number",
      "default": 0.6,
      "desc": "电流大小 (0~1)"
    },
    {
      "key": "field",
      "type": "boolean",
      "default": true,
      "desc": "是否放置磁铁"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.6545454545454545,
    1.6033766233766236,
    1.4025974025974026
  ],
  "target": [
    0,
    0.9892000000000001,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(AmpereForceDemo, manifest, container, options);
}

export const Component = AmpereForceDemo;
export { AmpereForceDemo, Viewport3D };
export default AmpereForceDemo;
