// 独立 3D 仪器组件入口：照相机模型 (camera-model)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { CameraModel } from "./component.js";

export const manifest = {
  "id": "camera-model",
  "exportName": "CameraModel",
  "zhName": "照相机模型",
  "category": "optics",
  "categoryZh": "光学仪器",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "机身、皮腔、镜头与毛玻璃取景屏组成的照相机模型",
  "defaults": {
    "focus": 0.5,
    "aperture": 0.5
  },
  "propsSchema": [
    {
      "key": "focus",
      "type": "number",
      "default": 0.5,
      "desc": "调焦 (0~1)"
    },
    {
      "key": "aperture",
      "type": "number",
      "default": 0.5,
      "desc": "光圈 (0~1)"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.4500000000000002,
    1.215
  ],
  "target": [
    0,
    0.9164,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(CameraModel, manifest, container, options);
}

export const Component = CameraModel;
export { CameraModel, Viewport3D };
export default CameraModel;
