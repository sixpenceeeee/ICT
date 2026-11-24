// 独立 3D 仪器组件入口：载玻片与盖玻片 (glass-slide)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { GlassSlide } from "./component.js";

export const manifest = {
  "id": "glass-slide",
  "exportName": "GlassSlide",
  "zhName": "载玻片与盖玻片",
  "category": "biology",
  "categoryZh": "生物解剖与显微模型",
  "discipline": "biology",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "载玻片、盖玻片与染色标本",
  "defaults": {
    "specimen": true,
    "coverslip": true
  },
  "propsSchema": [
    {
      "key": "specimen",
      "type": "boolean",
      "default": true,
      "desc": "是否放置标本"
    },
    {
      "key": "coverslip",
      "type": "boolean",
      "default": true,
      "desc": "是否盖盖玻片"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.6381818181818182,
    1.387792207792208,
    1.3675324675324678
  ],
  "target": [
    0,
    0.7812,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(GlassSlide, manifest, container, options);
}

export const Component = GlassSlide;
export { GlassSlide, Viewport3D };
export default GlassSlide;
