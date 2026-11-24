// 独立 3D 仪器组件入口：导轨立柱卡扣架 (support-bracket)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { SupportBracket } from "./component.js";

export const manifest = {
  "id": "support-bracket",
  "exportName": "SupportBracket",
  "zhName": "导轨立柱卡扣架",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": "Ls",
  "author": "extracted",
  "description": "金属小卡扣与微调固定支架",
  "defaults": {
    "front": false
  },
  "propsSchema": [
    {
      "key": "front",
      "type": "boolean",
      "default": false,
      "desc": "卡槽朝向"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.6,
    2,
    3.6
  ],
  "target": [
    0,
    0.9,
    0
  ],
  "usedInCount": 7,
  "usedInExperiments": [
    "high-phys-ticker",
    "high-phys-newton",
    "high-phys-projectile",
    "high-phys-resistivity",
    "high-phys-emf",
    "high-phys-momentum",
    "high-phys-interference"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(SupportBracket, manifest, container, options);
}

export const Component = SupportBracket;
export { SupportBracket, Viewport3D };
export default SupportBracket;
