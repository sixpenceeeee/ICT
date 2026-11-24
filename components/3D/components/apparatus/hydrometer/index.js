// 独立 3D 仪器组件入口：密度计 (hydrometer)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { Hydrometer } from "./component.js";

export const manifest = {
  "id": "hydrometer",
  "exportName": "Hydrometer",
  "zhName": "密度计",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "玻璃浮子、铅粒与刻度杆组成的液体密度计",
  "defaults": {
    "density": 1.1
  },
  "propsSchema": [
    {
      "key": "density",
      "type": "number",
      "default": 1.1,
      "desc": "被测液体密度 (g/cm³)，决定浸入深度"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.8938636363636362,
    2.0762987012987013,
    1.9154220779220776
  ],
  "target": [
    0,
    1.244,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(Hydrometer, manifest, container, options);
}

export const Component = Hydrometer;
export { Hydrometer, Viewport3D };
export default Hydrometer;
