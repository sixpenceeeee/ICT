// 独立 3D 仪器组件入口：生物玻片标本套装 (bio-prepared-slides)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { BioPreparedSlides } from "./component.js";

export const manifest = {
  "id": "bio-prepared-slides",
  "exportName": "BioPreparedSlides",
  "zhName": "生物玻片标本套装",
  "category": "biology",
  "categoryZh": "生物解剖与显微模型",
  "discipline": "biology",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "木盒装7片染色玻片（标签色带七色，各有盖片标本），盒盖后掀内衬绒布，一片斜立展示",
  "defaults": {
    "shown": 2
  },
  "propsSchema": [
    {
      "key": "shown",
      "type": "number",
      "default": 2,
      "desc": "斜立展示的玻片序号（0~6，越界自动收拢）"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.36,
    1.215
  ],
  "target": [
    0,
    0.8228,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(BioPreparedSlides, manifest, container, options);
}

export const Component = BioPreparedSlides;
export { BioPreparedSlides, Viewport3D };
export default BioPreparedSlides;
