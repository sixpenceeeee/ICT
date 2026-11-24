// 独立 3D 仪器组件入口：控温电热板加热台 (hot-plate-heater)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { HotPlateHeater } from "./component.js";

export const manifest = {
  "id": "hot-plate-heater",
  "exportName": "HotPlateHeater",
  "zhName": "控温电热板加热台",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": "x0",
  "author": "extracted",
  "description": "实验室台式加热板，开启时加热盘面发红光热辐射效应（可点击切换）",
  "defaults": {
    "on": true
  },
  "propsSchema": [
    {
      "key": "on",
      "type": "boolean",
      "default": true,
      "desc": "是否通电红热加热"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": "on",
  "camera": [
    2,
    2.2,
    3.8
  ],
  "target": [
    0,
    0.95,
    0
  ],
  "usedInCount": 6,
  "usedInExperiments": [
    "bio-leaf-starch",
    "chem-copper-mass",
    "chem-wax-melting",
    "chem-iodine-sublimation",
    "chem-simple-distillation",
    "chem-distillation-apparatus"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(HotPlateHeater, manifest, container, options);
}

export const Component = HotPlateHeater;
export { HotPlateHeater, Viewport3D };
export default HotPlateHeater;
