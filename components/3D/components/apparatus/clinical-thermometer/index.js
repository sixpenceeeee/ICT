// 独立 3D 仪器组件入口：体温计 (clinical-thermometer)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { ClinicalThermometer } from "./component.js";

export const manifest = {
  "id": "clinical-thermometer",
  "exportName": "ClinicalThermometer",
  "zhName": "体温计",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "缩口玻璃管体温计，含水银柱与刻度",
  "defaults": {
    "temperature": 37.2
  },
  "propsSchema": [
    {
      "key": "temperature",
      "type": "number",
      "default": 37.2,
      "desc": "体温 (35~42 °C)"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.32,
    1.215
  ],
  "target": [
    0,
    0.7812,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(ClinicalThermometer, manifest, container, options);
}

export const Component = ClinicalThermometer;
export { ClinicalThermometer, Viewport3D };
export default ClinicalThermometer;
