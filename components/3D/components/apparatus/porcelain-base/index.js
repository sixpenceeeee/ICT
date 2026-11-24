// 独立 3D 仪器组件入口：陶瓷槽座/耐高温底托 (porcelain-base)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { PorcelainBase } from "./component.js";

export const manifest = {
  "id": "porcelain-base",
  "exportName": "PorcelainBase",
  "zhName": "陶瓷槽座/耐高温底托",
  "category": "common",
  "categoryZh": "实验台、标注与通用原语",
  "discipline": "common",
  "sourceSymbol": "Nc",
  "author": "extracted",
  "description": "陶瓷蒸发槽与化学药品托盘",
  "defaults": {
    "size": [
      1.2,
      0.22,
      0.56
    ],
    "color": "#efede0"
  },
  "propsSchema": [
    {
      "key": "size",
      "type": "vec3",
      "default": [
        1.2,
        0.22,
        0.56
      ],
      "desc": "尺寸 [x,y,z]"
    },
    {
      "key": "color",
      "type": "string",
      "default": "#efede0",
      "desc": "陶瓷釉色"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.9,
    2.1,
    3.6
  ],
  "target": [
    0,
    0.9,
    0
  ],
  "usedInCount": 5,
  "usedInExperiments": [
    "chem-reduction",
    "chem-air-oxygen",
    "chem-peroxide-co2",
    "chem-naoh-aging",
    "chem-sulfate-test"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(PorcelainBase, manifest, container, options);
}

export const Component = PorcelainBase;
export { PorcelainBase, Viewport3D };
export default PorcelainBase;
