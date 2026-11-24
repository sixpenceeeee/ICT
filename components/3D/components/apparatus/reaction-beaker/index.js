// 独立 3D 仪器组件入口：敞口实验烧杯 (reaction-beaker)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { ReactionBeaker } from "./component.js";

export const manifest = {
  "id": "reaction-beaker",
  "exportName": "ReactionBeaker",
  "zhName": "敞口实验烧杯",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": "bn",
  "author": "extracted",
  "description": "化学反应常用敞口定量烧杯，支持包嵌其它玻璃器皿",
  "defaults": {
    "fill": 0.55,
    "color": "#9abec7"
  },
  "propsSchema": [
    {
      "key": "fill",
      "type": "number",
      "default": 0.55,
      "desc": "盛液量"
    },
    {
      "key": "color",
      "type": "string",
      "default": "#9abec7",
      "desc": "溶液颜色"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2,
    2.3,
    4
  ],
  "target": [
    0,
    1.25,
    0
  ],
  "usedInCount": 6,
  "usedInExperiments": [
    "bio-leaf-starch",
    "chem-barium-neutralization",
    "chem-sulfuric-dilution",
    "chem-airtightness",
    "chem-acid-base-salt",
    "chem-metal-activity"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(ReactionBeaker, manifest, container, options);
}

export const Component = ReactionBeaker;
export { ReactionBeaker, Viewport3D };
export default ReactionBeaker;
