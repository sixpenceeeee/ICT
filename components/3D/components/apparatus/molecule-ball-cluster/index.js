// 独立 3D 仪器组件入口：化学球棍分子原子簇 (molecule-ball-cluster)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { MoleculeBallCluster } from "./component.js";

export const manifest = {
  "id": "molecule-ball-cluster",
  "exportName": "MoleculeBallCluster",
  "zhName": "化学球棍分子原子簇",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": "$j",
  "author": "extracted",
  "description": "按 CPK 色标编码自动排列成三维分子球簇的可配比分子模型",
  "defaults": {
    "atoms": {
      "H": 2,
      "O": 1
    },
    "scale": 1.8
  },
  "propsSchema": [
    {
      "key": "atoms",
      "type": "object",
      "default": {
        "H": 2,
        "O": 1
      },
      "desc": "原子配比映射（支持 H/C/O/Fe/Na/Cl/Zn）"
    },
    {
      "key": "scale",
      "type": "number",
      "default": 1.8,
      "desc": "整体比例"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.7,
    2.1,
    3.6
  ],
  "target": [
    0,
    1.05,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "chem-equation-balance"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(MoleculeBallCluster, manifest, container, options);
}

export const Component = MoleculeBallCluster;
export { MoleculeBallCluster, Viewport3D };
export default MoleculeBallCluster;
