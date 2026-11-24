// 独立 3D 仪器组件入口：元器件绝缘接线座 (terminal-block)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { TerminalBlock } from "./component.js";

export const manifest = {
  "id": "terminal-block",
  "exportName": "TerminalBlock",
  "zhName": "元器件绝缘接线座",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": "Sa",
  "author": "extracted",
  "description": "深灰圆角绝缘电学器件安装底座",
  "defaults": {
    "width": 0.45,
    "depth": 0.55
  },
  "propsSchema": [
    {
      "key": "width",
      "type": "number",
      "default": 0.45,
      "desc": "宽度"
    },
    {
      "key": "depth",
      "type": "number",
      "default": 0.55,
      "desc": "深度"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.8,
    2,
    3.6
  ],
  "target": [
    0,
    0.9,
    0
  ],
  "usedInCount": 3,
  "usedInExperiments": [
    "solenoid",
    "circuit",
    "lamp-power"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(TerminalBlock, manifest, container, options);
}

export const Component = TerminalBlock;
export { TerminalBlock, Viewport3D };
export default TerminalBlock;
