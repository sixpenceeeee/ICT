// 独立 3D 仪器组件入口：盐桥 (salt-bridge)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { SaltBridge } from "./component.js";

export const manifest = {
  "id": "salt-bridge",
  "exportName": "SaltBridge",
  "zhName": "盐桥",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "装琼脂饱和溶液的 U 形盐桥",
  "defaults": {},
  "propsSchema": [],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.48,
    1.215
  ],
  "target": [
    0,
    0.9476,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(SaltBridge, manifest, container, options);
}

export const Component = SaltBridge;
export { SaltBridge, Viewport3D };
export default SaltBridge;
