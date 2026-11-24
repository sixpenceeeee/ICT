// 独立 3D 仪器组件入口：磨口试剂瓶 (reagent-bottle)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { ReagentBottle } from "./component.js";

export const manifest = {
  "id": "reagent-bottle",
  "exportName": "ReagentBottle",
  "zhName": "磨口试剂瓶",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": "Mt",
  "author": "extracted",
  "description": "带磨口塞与贴纸标牌的化学标准玻璃试剂瓶",
  "defaults": {
    "text": "HCl",
    "color": "#715b39"
  },
  "propsSchema": [
    {
      "key": "text",
      "type": "string",
      "default": "HCl",
      "desc": "试剂标签名称"
    },
    {
      "key": "color",
      "type": "string",
      "default": "#715b39",
      "desc": "试剂瓶身棕色/无色玻璃色"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.8,
    2.2,
    3.8
  ],
  "target": [
    0,
    1.15,
    0
  ],
  "usedInCount": 25,
  "usedInExperiments": [
    "bio-leaf-starch",
    "chem-iron-burn",
    "chem-reduction",
    "chem-golden-rain",
    "chem-snake",
    "chem-water-smoke",
    "chem-extinguisher",
    "chem-peroxide-co2",
    "bio-pigments",
    "chem-hydrogen-peroxide",
    "chem-oxygen-support",
    "chem-water-hardness",
    "chem-co2-fountain",
    "chem-carbon-sulfuric",
    "chem-hcl-fountain",
    "chem-zinc-fountain",
    "chem-naoh-aging",
    "chem-sulfate-test",
    "chem-sulfuric-dilution",
    "chem-charcoal-burning",
    "chem-hydrogen-water",
    "chem-chlorate-oxygen",
    "chem-acid-base-salt",
    "chem-metal-activity",
    "chem-sulfur-burning"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(ReagentBottle, manifest, container, options);
}

export const Component = ReagentBottle;
export { ReagentBottle, Viewport3D };
export default ReagentBottle;
