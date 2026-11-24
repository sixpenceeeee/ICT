// 独立 3D 仪器组件入口：分光计 (spectrometer)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { Spectrometer } from "./component.js";

export const manifest = {
  "id": "spectrometer",
  "exportName": "Spectrometer",
  "zhName": "分光计",
  "category": "optics",
  "categoryZh": "光学仪器",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "带角度盘的底座、准直管、可转望远镜与三棱镜台",
  "defaults": {
    "angle": 0.7
  },
  "propsSchema": [
    {
      "key": "angle",
      "type": "number",
      "default": 0.7,
      "desc": "望远镜转角 (rad)"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5890909090909091,
    1.5610389610389612,
    1.2623376623376623
  ],
  "target": [
    0,
    1.01,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(Spectrometer, manifest, container, options);
}

export const Component = Spectrometer;
export { Spectrometer, Viewport3D };
export default Spectrometer;
