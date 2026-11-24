// 独立 3D 仪器组件入口：数字传感器 (digital-sensor)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { DigitalSensor } from "./component.js";

export const manifest = {
  "id": "digital-sensor",
  "exportName": "DigitalSensor",
  "zhName": "数字传感器",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "带液晶屏与探头的数字传感器，可切换温度/光照/声音/运动",
  "defaults": {
    "kind": "temperature",
    "value": 0.62
  },
  "propsSchema": [
    {
      "key": "kind",
      "type": "string",
      "default": "temperature",
      "desc": "'temperature' / 'light' / 'sound' / 'motion'"
    },
    {
      "key": "value",
      "type": "number",
      "default": 0.62,
      "desc": "显示值 (0~1)"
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
  return mountApparatus(DigitalSensor, manifest, container, options);
}

export const Component = DigitalSensor;
export { DigitalSensor, Viewport3D };
export default DigitalSensor;
