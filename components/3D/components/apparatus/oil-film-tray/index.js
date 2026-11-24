// 独立 3D 仪器组件入口：油膜法实验盘 (oil-film-tray)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { OilFilmTray } from "./component.js";

export const manifest = {
  "id": "oil-film-tray",
  "exportName": "OilFilmTray",
  "zhName": "油膜法实验盘",
  "category": "optics",
  "categoryZh": "光学仪器",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "浅盘、水面、痱子粉层与油膜圆斑",
  "defaults": {
    "spread": 0.5,
    "dropped": true
  },
  "propsSchema": [
    {
      "key": "spread",
      "type": "number",
      "default": 0.5,
      "desc": "油膜扩展 (0~1)"
    },
    {
      "key": "dropped",
      "type": "boolean",
      "default": true,
      "desc": "是否滴入油酸"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.6545454545454545,
    1.4733766233766235,
    1.4025974025974026
  ],
  "target": [
    0,
    0.854,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(OilFilmTray, manifest, container, options);
}

export const Component = OilFilmTray;
export { OilFilmTray, Viewport3D };
export default OilFilmTray;
