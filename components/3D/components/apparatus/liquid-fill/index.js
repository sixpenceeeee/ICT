// 独立 3D 仪器组件入口：动态变化溶液柱 (liquid-fill)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { LiquidFill } from "./component.js";

export const manifest = {
  "id": "liquid-fill",
  "exportName": "LiquidFill",
  "zhName": "动态变化溶液柱",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": "tt",
  "author": "extracted",
  "description": "可在每帧动画平滑插值液位的容器内流体柱与表面高光膜",
  "defaults": {
    "radius": 0.55,
    "height": 1.4,
    "fill": 0.7,
    "color": "#78b5c5"
  },
  "propsSchema": [
    {
      "key": "radius",
      "type": "number",
      "default": 0.55,
      "desc": "液柱半径"
    },
    {
      "key": "height",
      "type": "number",
      "default": 1.4,
      "desc": "最大高度"
    },
    {
      "key": "fill",
      "type": "number|function",
      "default": 0.7,
      "desc": "充盈比 0~1"
    },
    {
      "key": "color",
      "type": "string",
      "default": "#78b5c5",
      "desc": "液体主色"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.9,
    2.2,
    3.8
  ],
  "target": [
    0,
    1.2,
    0
  ],
  "usedInCount": 32,
  "usedInExperiments": [
    "bio-leaf-starch",
    "chem-oxygen",
    "chem-iron-burn",
    "chem-electrolysis",
    "chem-reduction",
    "chem-golden-rain",
    "chem-air-oxygen",
    "chem-fountain",
    "chem-co2",
    "chem-wax-melting",
    "chem-iodine-sublimation",
    "bio-pigments",
    "chem-water-hardness",
    "chem-simple-distillation",
    "chem-distillation-apparatus",
    "chem-co2-fountain",
    "chem-carbon-sulfuric",
    "chem-barium-neutralization",
    "chem-hcl-fountain",
    "chem-zinc-fountain",
    "chem-naoh-aging",
    "chem-sulfate-test",
    "chem-ammonia-preparation",
    "chem-alcohol-flame",
    "chem-sulfuric-dilution",
    "chem-charcoal-burning",
    "chem-airtightness",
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
  return mountApparatus(LiquidFill, manifest, container, options);
}

export const Component = LiquidFill;
export { LiquidFill, Viewport3D };
export default LiquidFill;
