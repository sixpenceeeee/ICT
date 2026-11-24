// 独立 3D 仪器组件入口：气泡 / 烟雾 / 火星动态粒子 (particle-cloud)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { ParticleCloud } from "./component.js";

export const manifest = {
  "id": "particle-cloud",
  "exportName": "ParticleCloud",
  "zhName": "气泡 / 烟雾 / 火星动态粒子",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": "wt",
  "author": "extracted",
  "description": "基于 InstancedMesh 的轻量高频化学反应粒子喷涌组件",
  "defaults": {
    "count": 36,
    "color": "#9ee5f5",
    "height": 1.6,
    "radius": 0.35,
    "kind": "bubbles"
  },
  "propsSchema": [
    {
      "key": "count",
      "type": "number",
      "default": 36,
      "desc": "粒子数目"
    },
    {
      "key": "color",
      "type": "string",
      "default": "#9ee5f5",
      "desc": "粒子颜色"
    },
    {
      "key": "kind",
      "type": "string",
      "default": "bubbles",
      "desc": "'bubbles' | 'sparks' | 'dust' | 'crystals'"
    }
  ],
  "showBench": true,
  "needsTime": true,
  "interactiveToggle": null,
  "camera": [
    2,
    2.4,
    4
  ],
  "target": [
    0,
    1.35,
    0
  ],
  "usedInCount": 24,
  "usedInExperiments": [
    "chem-oxygen",
    "chem-iron-burn",
    "chem-electrolysis",
    "chem-dust",
    "chem-reduction",
    "chem-golden-rain",
    "chem-air-oxygen",
    "chem-fountain",
    "chem-co2",
    "chem-extinguisher",
    "chem-lime-aging",
    "chem-hydrogen-peroxide",
    "chem-simple-distillation",
    "chem-distillation-apparatus",
    "chem-co2-fountain",
    "chem-carbon-sulfuric",
    "chem-hcl-fountain",
    "chem-zinc-fountain",
    "chem-naoh-aging",
    "chem-sulfate-test",
    "chem-sulfuric-dilution",
    "chem-airtightness",
    "chem-co2-funnel",
    "chem-hydrogen-water"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(ParticleCloud, manifest, container, options);
}

export const Component = ParticleCloud;
export { ParticleCloud, Viewport3D };
export default ParticleCloud;
