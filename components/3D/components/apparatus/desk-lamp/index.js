// 独立 3D 仪器组件入口：家用照明台灯 (desk-lamp)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { DeskLamp } from "./component.js";

export const manifest = {
  "id": "desk-lamp",
  "exportName": "DeskLamp",
  "zhName": "家用照明台灯",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": "V9",
  "author": "extracted",
  "description": "含灯罩、球形泡壳与发光灯丝的家用台灯负载组件（源自 household-current）",
  "defaults": {
    "powered": true
  },
  "propsSchema": [
    {
      "key": "powered",
      "type": "boolean",
      "default": true,
      "desc": "开灯发光状态"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": "powered",
  "camera": [
    2,
    2.2,
    3.8
  ],
  "target": [
    0,
    1,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "household-current"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(DeskLamp, manifest, container, options);
}

export const Component = DeskLamp;
export { DeskLamp, Viewport3D };
export default DeskLamp;
