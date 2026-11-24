// 独立 3D 仪器组件入口：点滴板 (spot-plate)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { SpotPlate } from "./component.js";

export const manifest = {
  "id": "spot-plate",
  "exportName": "SpotPlate",
  "zhName": "点滴板",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "六孔白色点滴板，可滴加试剂",
  "defaults": {
    "drops": 3
  },
  "propsSchema": [
    {
      "key": "drops",
      "type": "number",
      "default": 3,
      "desc": "已滴孔数 (0~6)"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.33,
    1.215
  ],
  "target": [
    0,
    0.7916,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(SpotPlate, manifest, container, options);
}

export const Component = SpotPlate;
export { SpotPlate, Viewport3D };
export default SpotPlate;
