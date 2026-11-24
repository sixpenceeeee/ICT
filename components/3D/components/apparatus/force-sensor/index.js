// 独立 3D 仪器组件入口：数字力传感器 (force-sensor)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { ForceSensor } from "./component.js";

export const manifest = {
  "id": "force-sensor",
  "exportName": "ForceSensor",
  "zhName": "数字力传感器",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "带液晶显示与挂钩的数字测力传感器",
  "defaults": {
    "value": 4.8
  },
  "propsSchema": [
    {
      "key": "value",
      "type": "number",
      "default": 4.8,
      "desc": "显示读数 (N)"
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
  return mountApparatus(ForceSensor, manifest, container, options);
}

export const Component = ForceSensor;
export { ForceSensor, Viewport3D };
export default ForceSensor;
