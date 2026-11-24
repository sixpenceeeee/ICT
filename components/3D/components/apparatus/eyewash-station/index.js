// 独立 3D 仪器组件入口：洗眼器 (eyewash-station)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { EyewashStation } from "./component.js";

export const manifest = {
  "id": "eyewash-station",
  "exportName": "EyewashStation",
  "zhName": "洗眼器",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "立式洗眼器：铸铁底座+立管+双绿喷头+绿色手推踏板+进水支管与手轮",
  "defaults": {
    "flowOn": false
  },
  "propsSchema": [
    {
      "key": "flowOn",
      "type": "boolean",
      "default": false,
      "desc": "是否喷出水柱、水滴与地面积水"
    }
  ],
  "showBench": true,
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
  return mountApparatus(EyewashStation, manifest, container, options);
}

export const Component = EyewashStation;
export { EyewashStation, Viewport3D };
export default EyewashStation;
