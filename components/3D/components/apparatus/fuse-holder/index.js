// 独立 3D 仪器组件入口：保险丝座 (fuse-holder)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { FuseHolder } from "./component.js";

export const manifest = {
  "id": "fuse-holder",
  "exportName": "FuseHolder",
  "zhName": "保险丝座",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "玻璃管熔丝与两端黄铜夹片的保险丝座，可切换熔断状态",
  "defaults": {
    "blown": false
  },
  "propsSchema": [
    {
      "key": "blown",
      "type": "boolean",
      "default": false,
      "desc": "是否熔断（熔丝断开并留黑点）"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.42,
    1.215
  ],
  "target": [
    0,
    0.8852,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(FuseHolder, manifest, container, options);
}

export const Component = FuseHolder;
export { FuseHolder, Viewport3D };
export default FuseHolder;
