// 独立 3D 仪器组件入口：金属试管夹 / 十字夹 (test-tube-clamp)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { TestTubeClamp } from "./component.js";

export const manifest = {
  "id": "test-tube-clamp",
  "exportName": "TestTubeClamp",
  "zhName": "金属试管夹 / 十字夹",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": "Dj",
  "author": "extracted",
  "description": "金属实验架紧固夹",
  "defaults": {
    "width": 0.8
  },
  "propsSchema": [
    {
      "key": "width",
      "type": "number",
      "default": 0.8,
      "desc": "夹具延伸宽度"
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
    0.95,
    0
  ],
  "usedInCount": 30,
  "usedInExperiments": [
    "bio-leaf-starch",
    "chem-oxygen",
    "chem-iron-burn",
    "chem-electrolysis",
    "chem-reduction",
    "chem-fountain",
    "chem-water-smoke",
    "chem-wax-melting",
    "chem-peroxide-co2",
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
    "chem-ammonia-preparation",
    "chem-alcohol-flame",
    "chem-sulfuric-dilution",
    "chem-charcoal-burning",
    "chem-airtightness",
    "chem-co2-funnel",
    "chem-hydrogen-water",
    "chem-chlorate-oxygen",
    "chem-candle-observation",
    "chem-metal-activity",
    "chem-sulfur-burning"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(TestTubeClamp, manifest, container, options);
}

export const Component = TestTubeClamp;
export { TestTubeClamp, Viewport3D };
export default TestTubeClamp;
