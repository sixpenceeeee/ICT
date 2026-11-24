// 独立 3D 仪器组件入口：玻璃砖 (glass-block)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { GlassBlock } from "./component.js";

export const manifest = {
  "id": "glass-block",
  "exportName": "GlassBlock",
  "zhName": "玻璃砖",
  "category": "optics",
  "categoryZh": "光学仪器",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "长方形光学玻璃砖，可显示入射与折射光线",
  "defaults": {
    "ior": 1.5,
    "beam": true
  },
  "propsSchema": [
    {
      "key": "ior",
      "type": "number",
      "default": 1.5,
      "desc": "折射率"
    },
    {
      "key": "beam",
      "type": "boolean",
      "default": true,
      "desc": "是否显示光线"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.0636363636363637,
    1.962987012987013,
    2.2792207792207795
  ],
  "target": [
    0,
    0.958,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(GlassBlock, manifest, container, options);
}

export const Component = GlassBlock;
export { GlassBlock, Viewport3D };
export default GlassBlock;
