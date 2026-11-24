// 独立 3D 仪器组件入口：小孔成像装置 (pinhole-camera)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { PinholeCamera } from "./component.js";

export const manifest = {
  "id": "pinhole-camera",
  "exportName": "PinholeCamera",
  "zhName": "小孔成像装置",
  "category": "optics",
  "categoryZh": "光学仪器",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "暗箱、小孔板、半透明屏与烛焰组成的小孔成像装置",
  "defaults": {
    "holeSize": 0.02,
    "distance": 0.6
  },
  "propsSchema": [
    {
      "key": "holeSize",
      "type": "number",
      "default": 0.02,
      "desc": "小孔半径 (m)"
    },
    {
      "key": "distance",
      "type": "number",
      "default": 0.6,
      "desc": "小孔到屏的距离 (m)"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.0227272727272727,
    1.934025974025974,
    2.1915584415584415
  ],
  "target": [
    0,
    0.9684,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(PinholeCamera, manifest, container, options);
}

export const Component = PinholeCamera;
export { PinholeCamera, Viewport3D };
export default PinholeCamera;
