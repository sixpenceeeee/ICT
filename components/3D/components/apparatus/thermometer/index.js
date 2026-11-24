// 独立 3D 仪器组件入口：玻璃水银温度计 (thermometer)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { Thermometer } from "./component.js";

export const manifest = {
  "id": "thermometer",
  "exportName": "Thermometer",
  "zhName": "玻璃水银温度计",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": "vM",
  "author": "extracted",
  "description": "用于测定沸点或反应温度的实验室毛细管温度计",
  "defaults": {
    "sensor": 0.5,
    "top": 2.6
  },
  "propsSchema": [
    {
      "key": "sensor",
      "type": "number",
      "default": 0.5,
      "desc": "感温水银球端底端高度"
    },
    {
      "key": "top",
      "type": "number",
      "default": 2.6,
      "desc": "温度计顶端总高"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.8,
    2.6,
    4.2
  ],
  "target": [
    0,
    1.55,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "chem-distillation-apparatus"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(Thermometer, manifest, container, options);
}

export const Component = Thermometer;
export { Thermometer, Viewport3D };
export default Thermometer;
