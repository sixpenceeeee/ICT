// 独立 3D 仪器组件入口：干燥器 (desiccator)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { Desiccator } from "./component.js";

export const manifest = {
  "id": "desiccator",
  "exportName": "Desiccator",
  "zhName": "干燥器",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "带多孔瓷板与磨口盖的干燥器",
  "defaults": {
    "covered": true
  },
  "propsSchema": [
    {
      "key": "covered",
      "type": "boolean",
      "default": true,
      "desc": "是否盖盖"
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
  return mountApparatus(Desiccator, manifest, container, options);
}

export const Component = Desiccator;
export { Desiccator, Viewport3D };
export default Desiccator;
