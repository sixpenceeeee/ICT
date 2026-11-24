// 独立 3D 仪器组件入口：脊椎动物骨骼标本 (vertebrate-skeleton-specimen)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { VertebrateSkeletonSpecimen } from "./component.js";

export const manifest = {
  "id": "vertebrate-skeleton-specimen",
  "exportName": "VertebrateSkeletonSpecimen",
  "zhName": "脊椎动物骨骼标本",
  "category": "biology",
  "categoryZh": "生物解剖与显微模型",
  "discipline": "biology",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "兔/鸽骨骼标本：简化脊柱/肋/四肢/头骨固定于木底座双支杆（杆顶托环贴身），animal 切换兔或鸽",
  "defaults": {
    "animal": "rabbit"
  },
  "propsSchema": [
    {
      "key": "animal",
      "type": "string",
      "default": "rabbit",
      "desc": "取 'rabbit' 兔骨骼 / 'pigeon' 鸽骨骼"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.4100000000000001,
    1.215
  ],
  "target": [
    0,
    0.8748,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(VertebrateSkeletonSpecimen, manifest, container, options);
}

export const Component = VertebrateSkeletonSpecimen;
export { VertebrateSkeletonSpecimen, Viewport3D };
export default VertebrateSkeletonSpecimen;
