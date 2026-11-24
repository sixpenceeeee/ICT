// 独立 3D 仪器组件入口：天平分度盘/游码标尺板 (balance-dial-scale)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { BalanceDialScale } from "./component.js";

export const manifest = {
  "id": "balance-dial-scale",
  "exportName": "BalanceDialScale",
  "zhName": "天平分度盘/游码标尺板",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": "$f",
  "author": "extracted",
  "description": "天平横梁上的高精度标尺刻度牌",
  "defaults": {
    "dial": false
  },
  "propsSchema": [
    {
      "key": "dial",
      "type": "boolean",
      "default": false,
      "desc": "true 为指针分度盘，false 为 0~5g 游码标尺"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2,
    2.1,
    3.8
  ],
  "target": [
    0,
    1.2,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "balance"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(BalanceDialScale, manifest, container, options);
}

export const Component = BalanceDialScale;
export { BalanceDialScale, Viewport3D };
export default BalanceDialScale;
