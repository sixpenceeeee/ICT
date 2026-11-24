// 独立 3D 仪器组件入口：可点击正负接线柱 (circuit-terminal)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { CircuitTerminal } from "./component.js";

export const manifest = {
  "id": "circuit-terminal",
  "exportName": "CircuitTerminal",
  "zhName": "可点击正负接线柱",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": "an",
  "author": "extracted",
  "description": "支持点击选中高亮光环的交互式正/负极端子柱",
  "defaults": {
    "positive": true,
    "selected": false
  },
  "propsSchema": [
    {
      "key": "positive",
      "type": "boolean",
      "default": true,
      "desc": "true 为红色正极，false 为黑色负极"
    },
    {
      "key": "selected",
      "type": "boolean",
      "default": false,
      "desc": "是否处于连线选中高亮状态"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": "selected",
  "camera": [
    1.6,
    2,
    3.6
  ],
  "target": [
    0,
    0.95,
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
  return mountApparatus(CircuitTerminal, manifest, container, options);
}

export const Component = CircuitTerminal;
export { CircuitTerminal, Viewport3D };
export default CircuitTerminal;
