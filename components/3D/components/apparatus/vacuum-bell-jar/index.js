// 独立 3D 仪器组件入口：真空罩与抽气机 (vacuum-bell-jar)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { VacuumBellJar } from "./component.js";

export const manifest = {
  "id": "vacuum-bell-jar",
  "exportName": "VacuumBellJar",
  "zhName": "真空罩与抽气机",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "带密封底座的玻璃钟罩、罩内电铃与旁边的抽气机",
  "defaults": {
    "vacuum": 0.8,
    "ring": true
  },
  "propsSchema": [
    {
      "key": "vacuum",
      "type": "number",
      "default": 0.8,
      "desc": "真空度 (0~1)"
    },
    {
      "key": "ring",
      "type": "boolean",
      "default": true,
      "desc": "是否放电铃"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.8181818181818181,
    1.8392207792207793,
    1.7532467532467533
  ],
  "target": [
    0,
    1.0724,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(VacuumBellJar, manifest, container, options);
}

export const Component = VacuumBellJar;
export { VacuumBellJar, Viewport3D };
export default VacuumBellJar;
