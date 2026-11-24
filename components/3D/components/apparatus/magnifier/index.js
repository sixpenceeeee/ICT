// 独立 3D 仪器组件入口：放大镜 (magnifier)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { Magnifier } from "./component.js";

export const manifest = {
  "id": "magnifier",
  "exportName": "Magnifier",
  "zhName": "放大镜",
  "category": "biology",
  "categoryZh": "生物解剖与显微模型",
  "discipline": "biology",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "带柄双凸放大镜",
  "defaults": {
    "tilt": 0.5
  },
  "propsSchema": [
    {
      "key": "tilt",
      "type": "number",
      "default": 0.5,
      "desc": "镜面倾角 (rad)"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.5,
    1.215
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
  return mountApparatus(Magnifier, manifest, container, options);
}

export const Component = Magnifier;
export { Magnifier, Viewport3D };
export default Magnifier;
