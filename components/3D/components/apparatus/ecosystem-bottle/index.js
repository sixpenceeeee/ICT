// 独立 3D 仪器组件入口：生态缸 (ecosystem-bottle)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { EcosystemBottle } from "./component.js";

export const manifest = {
  "id": "ecosystem-bottle",
  "exportName": "EcosystemBottle",
  "zhName": "生态缸",
  "category": "biology",
  "categoryZh": "生物解剖与显微模型",
  "discipline": "biology",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "密封玻璃生态缸：底土沙石水洼+苔藓草皮+小植物株+鹅卵石，顶盖可扣合（软木密封条）或绕后沿掀开",
  "defaults": {
    "sealed": true
  },
  "propsSchema": [
    {
      "key": "sealed",
      "type": "boolean",
      "default": true,
      "desc": "顶盖是否扣合，false 时玻璃盖向后掀开"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.3900000000000001,
    1.215
  ],
  "target": [
    0,
    0.854,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(EcosystemBottle, manifest, container, options);
}

export const Component = EcosystemBottle;
export { EcosystemBottle, Viewport3D };
export default EcosystemBottle;
