// 独立 3D 仪器组件入口：恒温培养箱 (incubator)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { Incubator } from "./component.js";

export const manifest = {
  "id": "incubator",
  "exportName": "Incubator",
  "zhName": "恒温培养箱",
  "category": "biology",
  "categoryZh": "生物解剖与显微模型",
  "discipline": "biology",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "带观察窗的培养箱、隔板与培养皿",
  "defaults": {
    "open": false,
    "shelves": 2
  },
  "propsSchema": [
    {
      "key": "open",
      "type": "boolean",
      "default": false,
      "desc": "是否开门"
    },
    {
      "key": "shelves",
      "type": "number",
      "default": 2,
      "desc": "隔板层数 (1~4)"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.715090909090909,
    1.8110389610389608,
    1.5323376623376623
  ],
  "target": [
    0,
    1.1452,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(Incubator, manifest, container, options);
}

export const Component = Incubator;
export { Incubator, Viewport3D };
export default Incubator;
