// 独立 3D 仪器组件入口：试剂标签牌 (bottle-label)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { BottleLabel } from "./component.js";

export const manifest = {
  "id": "bottle-label",
  "exportName": "BottleLabel",
  "zhName": "试剂标签牌",
  "category": "common",
  "categoryZh": "实验台、标注与通用原语",
  "discipline": "common",
  "sourceSymbol": "zx",
  "author": "extracted",
  "description": "基于 CanvasTexture 的高清晰度玻璃器材平面标签贴片",
  "defaults": {
    "text": "NaOH 溶液",
    "width": 0.9
  },
  "propsSchema": [
    {
      "key": "text",
      "type": "string",
      "default": "NaOH 溶液",
      "desc": "显示文字"
    },
    {
      "key": "width",
      "type": "number",
      "default": 0.9,
      "desc": "标签宽度"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.8,
    2,
    3.6
  ],
  "target": [
    0,
    1.05,
    0
  ],
  "usedInCount": 26,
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
    "chem-barium-neutralization",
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
  return mountApparatus(BottleLabel, manifest, container, options);
}

export const Component = BottleLabel;
export { BottleLabel, Viewport3D };
export default BottleLabel;
