// 独立 3D 仪器组件入口：核糖体 mRNA 蛋白质翻译复合体 (bio-ribosome-translation)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { BioRibosomeTranslation } from "./component.js";

export const manifest = {
  "id": "bio-ribosome-translation",
  "exportName": "BioRibosomeTranslation",
  "zhName": "核糖体 mRNA 蛋白质翻译复合体",
  "category": "biology",
  "categoryZh": "生物解剖与显微模型",
  "discipline": "biology",
  "sourceSymbol": "y",
  "author": "extracted",
  "description": "呈现核糖体大小亚基、mRNA 密码子轨道、tRNA 搬运氨基酸脱水缩合肽链的三维模型",
  "defaults": {
    "stage": 2,
    "codon": 1
  },
  "propsSchema": [
    {
      "key": "codon",
      "type": "number",
      "default": 1,
      "desc": "读码位置 0=AUG 1=GCU 2=UUU 3=UAA"
    }
  ],
  "showBench": false,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2.8,
    4.1,
    10.2
  ],
  "target": [
    0.3,
    2.45,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "bio-protein"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(BioRibosomeTranslation, manifest, container, options);
}

export const Component = BioRibosomeTranslation;
export { BioRibosomeTranslation, Viewport3D };
export default BioRibosomeTranslation;
