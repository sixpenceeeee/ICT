// 独立 3D 仪器组件入口：单目显微镜 (optical-microscope)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { OpticalMicroscope } from "./component.js";

export const manifest = {
  "id": "optical-microscope",
  "exportName": "OpticalMicroscope",
  "zhName": "单目显微镜",
  "category": "optics",
  "categoryZh": "光学仪器",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "镜座、镜臂、载物台、物镜转换器、目镜与反光镜组成的显微镜",
  "defaults": {
    "focus": 0.5,
    "magnification": 10
  },
  "propsSchema": [
    {
      "key": "focus",
      "type": "number",
      "default": 0.5,
      "desc": "调焦位置 (0~1)"
    },
    {
      "key": "magnification",
      "type": "number",
      "default": 10,
      "desc": "物镜倍率（≥40 显示油镜标）"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.8468181818181817,
    2.0064935064935066,
    1.8146103896103893
  ],
  "target": [
    0,
    1.218,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(OpticalMicroscope, manifest, container, options);
}

export const Component = OpticalMicroscope;
export { OpticalMicroscope, Viewport3D };
export default OpticalMicroscope;
