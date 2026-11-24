// 独立 3D 仪器组件入口：有丝分裂染色体动态阶段模型 (mitosis-chromosome-stage)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { MitosisChromosomeStage } from "./component.js";

export const manifest = {
  "id": "mitosis-chromosome-stage",
  "exportName": "MitosisChromosomeStage",
  "zhName": "有丝分裂染色体动态阶段模型",
  "category": "biology",
  "categoryZh": "生物解剖与显微模型",
  "discipline": "biology",
  "sourceSymbol": "x5",
  "author": "extracted",
  "description": "包含中心体星射线、纺锤丝、赤道板排列及着丝粒分裂的有丝分裂立体染色体模型",
  "defaults": {
    "stage": 1
  },
  "propsSchema": [
    {
      "key": "stage",
      "type": "number",
      "default": 1,
      "desc": "分裂时期 0间期 1前期 2中期 3后末期"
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
    "bio-mitosis"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(MitosisChromosomeStage, manifest, container, options);
}

export const Component = MitosisChromosomeStage;
export { MitosisChromosomeStage, Viewport3D };
export default MitosisChromosomeStage;
