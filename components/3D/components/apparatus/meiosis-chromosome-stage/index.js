// 独立 3D 仪器组件入口：减数分裂四分体染色体模型 (meiosis-chromosome-stage)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { MeiosisChromosomeStage } from "./component.js";

export const manifest = {
  "id": "meiosis-chromosome-stage",
  "exportName": "MeiosisChromosomeStage",
  "zhName": "减数分裂四分体染色体模型",
  "category": "biology",
  "categoryZh": "生物解剖与显微模型",
  "discipline": "biology",
  "sourceSymbol": "x5",
  "author": "extracted",
  "description": "展现同源染色体联会四分体与两次分裂细胞演化过程的立体显微模型",
  "defaults": {
    "stage": 1
  },
  "propsSchema": [
    {
      "key": "stage",
      "type": "number",
      "default": 1,
      "desc": "减数分裂阶段 0~4（单细胞至四分体分离成四子细胞）"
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
    "bio-meiosis"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(MeiosisChromosomeStage, manifest, container, options);
}

export const Component = MeiosisChromosomeStage;
export { MeiosisChromosomeStage, Viewport3D };
export default MeiosisChromosomeStage;
