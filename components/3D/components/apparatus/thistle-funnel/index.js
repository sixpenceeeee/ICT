// 独立 3D 仪器组件入口：长颈漏斗 (thistle-funnel)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { ThistleFunnel } from "./component.js";

export const manifest = {
  "id": "thistle-funnel",
  "exportName": "ThistleFunnel",
  "zhName": "长颈漏斗",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "带球形长颈的玻璃漏斗",
  "defaults": {
    "length": 0.5
  },
  "propsSchema": [
    {
      "key": "length",
      "type": "number",
      "default": 0.5,
      "desc": "长颈长度 (m)"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.52,
    1.215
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
  return mountApparatus(ThistleFunnel, manifest, container, options);
}

export const Component = ThistleFunnel;
export { ThistleFunnel, Viewport3D };
export default ThistleFunnel;
