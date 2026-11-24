// 独立 3D 仪器组件入口：接种环 (inoculating-loop)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { InoculatingLoop } from "./component.js";

export const manifest = {
  "id": "inoculating-loop",
  "exportName": "InoculatingLoop",
  "zhName": "接种环",
  "category": "biology",
  "categoryZh": "生物解剖与显微模型",
  "discipline": "biology",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "胶木隔热柄（防滑环+尾帽+黄铜箍）+铬丝前端，环丝带菌膜/直针两态，平放台面的微生物接种工具",
  "defaults": {
    "loopOpen": true
  },
  "propsSchema": [
    {
      "key": "loopOpen",
      "type": "boolean",
      "default": true,
      "desc": "前端形态，true=环丝（带菌膜），false=直针"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.315,
    1.215
  ],
  "target": [
    0,
    0.776,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(InoculatingLoop, manifest, container, options);
}

export const Component = InoculatingLoop;
export { InoculatingLoop, Viewport3D };
export default InoculatingLoop;
