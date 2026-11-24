// 独立 3D 仪器组件入口：植物根尖四分区立体模型 (bio-root-tip-model)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { BioRootTipModel } from "./component.js";

export const manifest = {
  "id": "bio-root-tip-model",
  "exportName": "BioRootTipModel",
  "zhName": "植物根尖四分区立体模型",
  "category": "biology",
  "categoryZh": "生物解剖与显微模型",
  "discipline": "biology",
  "sourceSymbol": "y",
  "author": "extracted",
  "description": "包含根冠、分生区、伸长区、成熟区导管与立体根毛的显微植物根尖解剖模型",
  "defaults": {
    "spread": 30,
    "part": 0
  },
  "propsSchema": [
    {
      "key": "spread",
      "type": "number",
      "default": 30,
      "desc": "根冠至成熟区分段拉开间距"
    }
  ],
  "showBench": false,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    5,
    5.7,
    11.5
  ],
  "target": [
    0.3,
    2.8,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "bio-root-tip"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(BioRootTipModel, manifest, container, options);
}

export const Component = BioRootTipModel;
export { BioRootTipModel, Viewport3D };
export default BioRootTipModel;
