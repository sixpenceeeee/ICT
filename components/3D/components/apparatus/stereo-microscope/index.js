// 独立 3D 仪器组件入口：体视显微镜 (stereo-microscope)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { StereoMicroscope } from "./component.js";

export const manifest = {
  "id": "stereo-microscope",
  "exportName": "StereoMicroscope",
  "zhName": "体视显微镜",
  "category": "biology",
  "categoryZh": "生物解剖与显微模型",
  "discipline": "biology",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "双目体视显微镜（镜座、立柱、双目目镜与上下光源）",
  "defaults": {
    "focus": 0.5,
    "light": true
  },
  "propsSchema": [
    {
      "key": "focus",
      "type": "number",
      "default": 0.5,
      "desc": "调焦位置 (0~1)"
    },
    {
      "key": "light",
      "type": "boolean",
      "default": true,
      "desc": "底光源是否开启"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.809181818181818,
    1.9506493506493505,
    1.7339610389610387
  ],
  "target": [
    0,
    1.1972,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(StereoMicroscope, manifest, container, options);
}

export const Component = StereoMicroscope;
export { StereoMicroscope, Viewport3D };
export default StereoMicroscope;
