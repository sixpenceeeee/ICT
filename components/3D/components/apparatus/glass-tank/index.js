// 独立 3D 仪器组件入口：透明玻璃水槽 (glass-tank)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { GlassTank } from "./component.js";

export const manifest = {
  "id": "glass-tank",
  "exportName": "GlassTank",
  "zhName": "透明玻璃水槽",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": "jn",
  "author": "extracted",
  "description": "菲涅尔玻璃材质方形水槽，常用于浮力、排水集气与阿基米德实验",
  "defaults": {
    "width": 1.8,
    "height": 1.6,
    "depth": 1.3,
    "level": 1.1
  },
  "propsSchema": [
    {
      "key": "width",
      "type": "number",
      "default": 1.8,
      "desc": "宽度"
    },
    {
      "key": "height",
      "type": "number",
      "default": 1.6,
      "desc": "槽体总高"
    },
    {
      "key": "depth",
      "type": "number",
      "default": 1.3,
      "desc": "前后深度"
    },
    {
      "key": "level",
      "type": "number",
      "default": 1.1,
      "desc": "内部液位高度"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2.4,
    2.4,
    4.2
  ],
  "target": [
    0,
    1.25,
    0
  ],
  "usedInCount": 4,
  "usedInExperiments": [
    "piston-pump",
    "buoyancy",
    "pressure",
    "vessels"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(GlassTank, manifest, container, options);
}

export const Component = GlassTank;
export { GlassTank, Viewport3D };
export default GlassTank;
