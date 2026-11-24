// 独立 3D 仪器组件入口：生物解剖组织着色单元 (bio-vessel-mesh)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { BioVesselMesh } from "./component.js";

export const manifest = {
  "id": "bio-vessel-mesh",
  "exportName": "BioVesselMesh",
  "zhName": "生物解剖组织着色单元",
  "category": "biology",
  "categoryZh": "生物解剖与显微模型",
  "discipline": "biology",
  "sourceSymbol": "me",
  "author": "extracted",
  "description": "为自定义生物解剖 BufferGeometry 赋能次表面微光生物组织材质的通用容器",
  "defaults": {
    "kind": "vascular",
    "transparent": false
  },
  "propsSchema": [
    {
      "key": "kind",
      "type": "string",
      "default": "vascular",
      "desc": "材质分类 'vascular' | 'bone' | 'petal' | 'epidermis' | 'plastid'"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2,
    2.2,
    4
  ],
  "target": [
    0,
    1.2,
    0
  ],
  "usedInCount": 14,
  "usedInExperiments": [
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
  return mountApparatus(BioVesselMesh, manifest, container, options);
}

export const Component = BioVesselMesh;
export { BioVesselMesh, Viewport3D };
export default BioVesselMesh;
