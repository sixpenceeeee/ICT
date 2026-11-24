// 独立 3D 仪器组件入口：灭火器 (fire-extinguisher)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { FireExtinguisher } from "./component.js";

export const manifest = {
  "id": "fire-extinguisher",
  "exportName": "FireExtinguisher",
  "zhName": "灭火器",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "红色瓶体+黑色胶管喇叭喷嘴+黄铜阀头压把+压力表+保险销铅封+底座",
  "defaults": {
    "pressurized": true
  },
  "propsSchema": [
    {
      "key": "pressurized",
      "type": "boolean",
      "default": true,
      "desc": "压力表指针指向绿区（否则倒向红区）"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.53,
    1.215
  ],
  "target": [
    0,
    0.9996,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(FireExtinguisher, manifest, container, options);
}

export const Component = FireExtinguisher;
export { FireExtinguisher, Viewport3D };
export default FireExtinguisher;
