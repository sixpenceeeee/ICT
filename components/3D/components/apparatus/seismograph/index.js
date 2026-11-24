// 独立 3D 仪器组件入口：地震仪 (seismograph)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { Seismograph } from "./component.js";

export const manifest = {
  "id": "seismograph",
  "exportName": "Seismograph",
  "zhName": "地震仪",
  "category": "geography",
  "categoryZh": "地理天体与地形模型",
  "discipline": "geography",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "立柱框架、摆锤、记录鼓与记录笔",
  "defaults": {
    "swing": 0.2
  },
  "propsSchema": [
    {
      "key": "swing",
      "type": "number",
      "default": 0.2,
      "desc": "摆锤偏角 (rad)"
    }
  ],
  "showBench": false,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.9032727272727271,
    2.0902597402597403,
    1.9355844155844155
  ],
  "target": [
    0,
    1.2492,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(Seismograph, manifest, container, options);
}

export const Component = Seismograph;
export { Seismograph, Viewport3D };
export default Seismograph;
