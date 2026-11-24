// 独立 3D 仪器组件入口：生物解剖/标本台 (bio-specimen-bench)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { BioSpecimenBench } from "./component.js";

export const manifest = {
  "id": "bio-specimen-bench",
  "exportName": "BioSpecimenBench",
  "zhName": "生物解剖/标本台",
  "category": "common",
  "categoryZh": "实验台、标注与通用原语",
  "discipline": "common",
  "sourceSymbol": "Vu",
  "author": "extracted",
  "description": "柔光浅色质感解剖与微观标本观察底台",
  "defaults": {
    "width": 5.8,
    "depth": 3
  },
  "propsSchema": [
    {
      "key": "width",
      "type": "number",
      "default": 5.8,
      "desc": "标本台宽度"
    },
    {
      "key": "depth",
      "type": "number",
      "default": 3,
      "desc": "标本台深度"
    }
  ],
  "showBench": false,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    4.2,
    3.2,
    6.8
  ],
  "target": [
    0,
    0.2,
    0
  ],
  "usedInCount": 15,
  "usedInExperiments": [
    "bio-leaf-structure",
    "bio-plant-cell",
    "bio-animal-cell",
    "bio-seed",
    "bio-flower",
    "bio-root-tip",
    "bio-membrane",
    "bio-mitosis",
    "bio-meiosis",
    "bio-dna-replication",
    "bio-protein",
    "bio-plasmolysis",
    "bio-pigments",
    "bio-pcr",
    "bio-red-cell"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(BioSpecimenBench, manifest, container, options);
}

export const Component = BioSpecimenBench;
export { BioSpecimenBench, Viewport3D };
export default BioSpecimenBench;
