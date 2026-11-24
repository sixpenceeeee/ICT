// 独立 3D 仪器组件入口：化石标本 (fossil-specimens)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { FossilSpecimens } from "./component.js";

export const manifest = {
  "id": "fossil-specimens",
  "exportName": "FossilSpecimens",
  "zhName": "化石标本",
  "category": "geography",
  "categoryZh": "地理天体与地形模型",
  "discipline": "geography",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "标本盒四块灰岩石板浅浮雕：三叶虫分节、菊石螺旋、鱼形尾鳍、植物叶脉印痕，配白标签与玻璃盖",
  "defaults": {},
  "propsSchema": [],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.3250000000000002,
    1.215
  ],
  "target": [
    0,
    0.7864,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(FossilSpecimens, manifest, container, options);
}

export const Component = FossilSpecimens;
export { FossilSpecimens, Viewport3D };
export default FossilSpecimens;
