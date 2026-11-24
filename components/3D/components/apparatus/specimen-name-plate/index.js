// 独立 3D 仪器组件入口：标本说明标牌 (specimen-name-plate)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { SpecimenNamePlate } from "./component.js";

export const manifest = {
  "id": "specimen-name-plate",
  "exportName": "SpecimenNamePlate",
  "zhName": "标本说明标牌",
  "category": "common",
  "categoryZh": "实验台、标注与通用原语",
  "discipline": "common",
  "sourceSymbol": "xn",
  "author": "extracted",
  "description": "立于标本台前方用于命名实验对象的浅绿标牌",
  "defaults": {
    "text": "生物显微切面",
    "width": 1.5,
    "height": 0.32,
    "color": "#bfd8ce"
  },
  "propsSchema": [
    {
      "key": "text",
      "type": "string",
      "default": "生物显微切面",
      "desc": "标本名"
    },
    {
      "key": "width",
      "type": "number",
      "default": 1.5,
      "desc": "牌面宽度"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2,
    2.1,
    3.8
  ],
  "target": [
    0,
    1,
    0
  ],
  "usedInCount": 5,
  "usedInExperiments": [
    "prism-pressure",
    "stacked-pressure",
    "equal-force-cut",
    "equal-pressure-cut",
    "shaped-vessels"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(SpecimenNamePlate, manifest, container, options);
}

export const Component = SpecimenNamePlate;
export { SpecimenNamePlate, Viewport3D };
export default SpecimenNamePlate;
