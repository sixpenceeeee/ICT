// 独立 3D 仪器组件入口：示波器 (oscilloscope)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { Oscilloscope } from "./component.js";

export const manifest = {
  "id": "oscilloscope",
  "exportName": "Oscilloscope",
  "zhName": "示波器",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "带荧光屏、栅格、扫描与增益旋钮的示波器",
  "defaults": {
    "amplitude": 0.7,
    "waveform": "sine"
  },
  "propsSchema": [
    {
      "key": "amplitude",
      "type": "number",
      "default": 0.7,
      "desc": "波形幅度 (0~1)"
    },
    {
      "key": "waveform",
      "type": "string",
      "default": "sine",
      "desc": "'sine' 正弦 / 'square' 方波"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.52,
    1.215
  ],
  "target": [
    0,
    0.9892000000000001,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(Oscilloscope, manifest, container, options);
}

export const Component = Oscilloscope;
export { Oscilloscope, Viewport3D };
export default Oscilloscope;
