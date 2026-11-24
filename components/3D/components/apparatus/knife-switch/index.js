// 独立 3D 仪器组件入口：单刀开关 (knife-switch)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { KnifeSwitch } from "./component.js";

export const manifest = {
  "id": "knife-switch",
  "exportName": "KnifeSwitch",
  "zhName": "单刀开关",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": "Wh",
  "author": "extracted",
  "description": "金属刀片 + 绝缘手柄的单刀单掷电路开关（支持直接点击开合）",
  "defaults": {
    "closed": 0
  },
  "propsSchema": [
    {
      "key": "closed",
      "type": "number",
      "default": 0,
      "desc": "开合状态：1 闭合 / 0 断开"
    },
    {
      "key": "onClick",
      "type": "function",
      "default": null,
      "desc": "点击切换回调"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": "closed",
  "camera": [
    1.8,
    2.1,
    3.8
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
  return mountApparatus(KnifeSwitch, manifest, container, options);
}

export const Component = KnifeSwitch;
export { KnifeSwitch, Viewport3D };
export default KnifeSwitch;
