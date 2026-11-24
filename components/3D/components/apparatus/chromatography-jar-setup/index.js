// 独立 3D 仪器组件入口：绿叶色素纸层析分离缸装置 (chromatography-jar-setup)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { ChromatographyJarSetup } from "./component.js";

export const manifest = {
  "id": "chromatography-jar-setup",
  "exportName": "ChromatographyJarSetup",
  "zhName": "绿叶色素纸层析分离缸装置",
  "category": "biology",
  "categoryZh": "生物解剖与显微模型",
  "discipline": "biology",
  "sourceSymbol": "GlassVessel",
  "author": "extracted",
  "description": "包含层析试剂瓶、滴管、玻璃层析缸与四色色素带清晰分离的滤纸条装置",
  "defaults": {
    "stage": 2,
    "submerged": 0
  },
  "propsSchema": [
    {
      "key": "stage",
      "type": "number",
      "default": 2,
      "desc": "层析分离过程阶段 0~2"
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
    "bio-pigments"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(ChromatographyJarSetup, manifest, container, options);
}

export const Component = ChromatographyJarSetup;
export { ChromatographyJarSetup, Viewport3D };
export default ChromatographyJarSetup;
