// 独立 3D 仪器组件入口：量热器 (calorimeter)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { Calorimeter } from "./component.js";

export const manifest = {
  "id": "calorimeter",
  "exportName": "Calorimeter",
  "zhName": "量热器",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "双壁量热器、隔热盖、搅拌器与温度计",
  "defaults": {
    "level": 0.6,
    "temperature": 42
  },
  "propsSchema": [
    {
      "key": "level",
      "type": "number",
      "default": 0.6,
      "desc": "液面比例 (0~0.8)"
    },
    {
      "key": "temperature",
      "type": "number",
      "default": 42,
      "desc": "温度 (°C)"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.57,
    1.215
  ],
  "target": [
    0,
    1.0412,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(Calorimeter, manifest, container, options);
}

export const Component = Calorimeter;
export { Calorimeter, Viewport3D };
export default Calorimeter;
