// 独立 3D 仪器组件入口：铂丝 (platinum-wire)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { PlatinumWire } from "./component.js";

export const manifest = {
  "id": "platinum-wire",
  "exportName": "PlatinumWire",
  "zhName": "铂丝",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "焰色反应用铂丝：细直银亮铂丝竖在玻璃柄棒顶端熔封，可选丝端小环",
  "defaults": {
    "length": 0.05,
    "rodLength": 0.13,
    "loop": false
  },
  "propsSchema": [
    {
      "key": "length",
      "type": "number",
      "default": 0.05,
      "desc": "铂丝露出长度（米）"
    },
    {
      "key": "rodLength",
      "type": "number",
      "default": 0.13,
      "desc": "玻璃柄棒长（米）"
    },
    {
      "key": "loop",
      "type": "boolean",
      "default": false,
      "desc": "丝端是否弯成小环"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.385,
    1.215
  ],
  "target": [
    0,
    0.8488,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(PlatinumWire, manifest, container, options);
}

export const Component = PlatinumWire;
export { PlatinumWire, Viewport3D };
export default PlatinumWire;
