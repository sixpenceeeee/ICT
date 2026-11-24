// 独立 3D 仪器组件入口：实验防滑/绝缘衬垫 (bench-pad)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { BenchPad } from "./component.js";

export const manifest = {
  "id": "bench-pad",
  "exportName": "BenchPad",
  "zhName": "实验防滑/绝缘衬垫",
  "category": "common",
  "categoryZh": "实验台、标注与通用原语",
  "discipline": "common",
  "sourceSymbol": "Vo",
  "author": "extracted",
  "description": "铺于实验桌面放置木块或高压器件的防滑橡胶/木质垫板",
  "defaults": {
    "size": [
      1.8,
      1
    ],
    "dark": true
  },
  "propsSchema": [
    {
      "key": "size",
      "type": "vec2",
      "default": [
        1.8,
        1
      ],
      "desc": "长宽尺寸"
    },
    {
      "key": "dark",
      "type": "boolean",
      "default": true,
      "desc": "深色橡胶纹理"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2,
    2.2,
    3.8
  ],
  "target": [
    0,
    0.85,
    0
  ],
  "usedInCount": 4,
  "usedInExperiments": [
    "friction-measure",
    "friction-board",
    "friction-stack",
    "rolling-friction"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(BenchPad, manifest, container, options);
}

export const Component = BenchPad;
export { BenchPad, Viewport3D };
export default BenchPad;
