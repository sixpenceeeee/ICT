// 独立 3D 仪器组件入口：衍射光栅 (diffraction-grating)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { DiffractionGrating } from "./component.js";

export const manifest = {
  "id": "diffraction-grating",
  "exportName": "DiffractionGrating",
  "zhName": "衍射光栅",
  "category": "optics",
  "categoryZh": "光学仪器",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "带框光栅片（刻线密度可调）与支架",
  "defaults": {
    "linesPerMm": 300
  },
  "propsSchema": [
    {
      "key": "linesPerMm",
      "type": "number",
      "default": 300,
      "desc": "每毫米刻线数"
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
  return mountApparatus(DiffractionGrating, manifest, container, options);
}

export const Component = DiffractionGrating;
export { DiffractionGrating, Viewport3D };
export default DiffractionGrating;
