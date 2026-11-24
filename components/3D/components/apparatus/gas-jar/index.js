// 独立 3D 仪器组件入口：集气瓶与毛玻璃片 (gas-jar)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { GasJar } from "./component.js";

export const manifest = {
  "id": "gas-jar",
  "exportName": "GasJar",
  "zhName": "集气瓶与毛玻璃片",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": "Nx",
  "author": "extracted",
  "description": "磨砂瓶口配玻璃盖片与液封效果的标准集气瓶",
  "defaults": {
    "radius": 0.75,
    "fill": 0.5,
    "color": "#9ebfca"
  },
  "propsSchema": [
    {
      "key": "radius",
      "type": "number",
      "default": 0.75,
      "desc": "集气瓶半径"
    },
    {
      "key": "fill",
      "type": "number",
      "default": 0.5,
      "desc": "气体或水位填充比例"
    },
    {
      "key": "color",
      "type": "string",
      "default": "#9ebfca",
      "desc": "气体/液体染色"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2.1,
    2.4,
    4.1
  ],
  "target": [
    0,
    1.35,
    0
  ],
  "usedInCount": 3,
  "usedInExperiments": [
    "chem-fountain",
    "chem-co2-fountain",
    "chem-hcl-fountain"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(GasJar, manifest, container, options);
}

export const Component = GasJar;
export { GasJar, Viewport3D };
export default GasJar;
