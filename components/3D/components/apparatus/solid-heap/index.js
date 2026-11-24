// 独立 3D 仪器组件入口：固体粉末 / 晶体颗粒堆 (solid-heap)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { SolidHeap } from "./component.js";

export const manifest = {
  "id": "solid-heap",
  "exportName": "SolidHeap",
  "zhName": "固体粉末 / 晶体颗粒堆",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": "Nt",
  "author": "extracted",
  "description": "多面体聚簇形成的化学固体反应物粉末堆积模型",
  "defaults": {
    "radius": 0.45,
    "color": "#69324f",
    "amount": 1
  },
  "propsSchema": [
    {
      "key": "radius",
      "type": "number",
      "default": 0.45,
      "desc": "铺展半径"
    },
    {
      "key": "color",
      "type": "string",
      "default": "#69324f",
      "desc": "粉末颜色"
    },
    {
      "key": "amount",
      "type": "number",
      "default": 1,
      "desc": "堆积余量 0~1"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.7,
    2,
    3.6
  ],
  "target": [
    0,
    0.9,
    0
  ],
  "usedInCount": 22,
  "usedInExperiments": [
    "chem-oxygen",
    "chem-iron-burn",
    "chem-dust",
    "chem-reduction",
    "chem-golden-rain",
    "chem-snake",
    "chem-air-oxygen",
    "chem-water-smoke",
    "chem-copper-mass",
    "chem-extinguisher",
    "chem-lime-aging",
    "chem-iodine-sublimation",
    "chem-peroxide-co2",
    "chem-hydrogen-peroxide",
    "chem-water-hardness",
    "chem-carbon-sulfuric",
    "chem-barium-neutralization",
    "chem-naoh-aging",
    "chem-sulfate-test",
    "chem-ammonia-preparation",
    "chem-co2-funnel",
    "chem-chlorate-oxygen"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(SolidHeap, manifest, container, options);
}

export const Component = SolidHeap;
export { SolidHeap, Viewport3D };
export default SolidHeap;
