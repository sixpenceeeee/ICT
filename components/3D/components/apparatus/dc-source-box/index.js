// 独立 3D 仪器组件入口：高中直流电池盒电源 (dc-source-box)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { DCSourceBox } from "./component.js";

export const manifest = {
  "id": "dc-source-box",
  "exportName": "DCSourceBox",
  "zhName": "高中直流电池盒电源",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": "vp",
  "author": "extracted",
  "description": "高中电学实验专用的密封电池盒直流电源模块",
  "defaults": {
    "title": "DC CELL",
    "value": "3.0 V"
  },
  "propsSchema": [
    {
      "key": "title",
      "type": "string",
      "default": "DC CELL",
      "desc": "电源盒铭牌"
    },
    {
      "key": "value",
      "type": "string",
      "default": "3.0 V",
      "desc": "标称电动势/电压"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2.1,
    2.2,
    3.8
  ],
  "target": [
    0,
    1,
    0
  ],
  "usedInCount": 2,
  "usedInExperiments": [
    "high-phys-resistivity",
    "high-phys-emf"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(DCSourceBox, manifest, container, options);
}

export const Component = DCSourceBox;
export { DCSourceBox, Viewport3D };
export default DCSourceBox;
