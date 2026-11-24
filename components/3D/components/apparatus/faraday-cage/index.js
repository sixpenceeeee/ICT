// 独立 3D 仪器组件入口：静电屏蔽罩 (faraday-cage)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { FaradayCage } from "./component.js";

export const manifest = {
  "id": "faraday-cage",
  "exportName": "FaradayCage",
  "zhName": "静电屏蔽罩",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "金属网罩与罩内验电器，可演示静电屏蔽",
  "defaults": {
    "covered": true
  },
  "propsSchema": [
    {
      "key": "covered",
      "type": "boolean",
      "default": true,
      "desc": "是否盖上金属网盖"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.54,
    1.215
  ],
  "target": [
    0,
    1.01,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(FaradayCage, manifest, container, options);
}

export const Component = FaradayCage;
export { FaradayCage, Viewport3D };
export default FaradayCage;
