// 独立 3D 仪器组件入口：玻璃反应容器 / 烧杯 (glass-vessel)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { GlassVessel } from "./component.js";

export const manifest = {
  "id": "glass-vessel",
  "exportName": "GlassVessel",
  "zhName": "玻璃反应容器 / 烧杯",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": "Pe",
  "author": "extracted",
  "description": "高透物理材质玻璃圆筒/反应烧杯，支持嵌套液体、固体粒子与气泡效果",
  "defaults": {
    "radius": 0.65,
    "height": 1.7,
    "closedTop": false
  },
  "propsSchema": [
    {
      "key": "radius",
      "type": "number",
      "default": 0.65,
      "desc": "容器半径"
    },
    {
      "key": "height",
      "type": "number",
      "default": 1.7,
      "desc": "容器高度"
    },
    {
      "key": "closedTop",
      "type": "boolean",
      "default": false,
      "desc": "是否封闭顶面"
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
    1.35,
    0
  ],
  "usedInCount": 38,
  "usedInExperiments": [
    "bio-leaf-starch",
    "chem-oxygen",
    "chem-iron-burn",
    "chem-electrolysis",
    "chem-reduction",
    "chem-golden-rain",
    "chem-air-oxygen",
    "chem-fountain",
    "chem-water-smoke",
    "chem-co2",
    "chem-copper-mass",
    "chem-wax-melting",
    "chem-lime-aging",
    "chem-iodine-sublimation",
    "chem-peroxide-co2",
    "bio-pigments",
    "chem-hydrogen-peroxide",
    "chem-oxygen-support",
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
    "chem-sulfuric-dilution",
    "chem-charcoal-burning",
    "chem-airtightness",
    "chem-co2-funnel",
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
  return mountApparatus(GlassVessel, manifest, container, options);
}

export const Component = GlassVessel;
export { GlassVessel, Viewport3D };
export default GlassVessel;
