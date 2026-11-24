// 独立 3D 仪器组件入口：滤光片 (color-filter)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { ColorFilter } from "./component.js";

export const manifest = {
  "id": "color-filter",
  "exportName": "ColorFilter",
  "zhName": "滤光片",
  "category": "optics",
  "categoryZh": "光学仪器",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "带框单色滤光片（红/绿/蓝可换）",
  "defaults": {
    "color": "#e23b3b",
    "showHolder": true
  },
  "propsSchema": [
    {
      "key": "color",
      "type": "string",
      "default": "#e23b3b",
      "desc": "滤光片颜色"
    },
    {
      "key": "showHolder",
      "type": "boolean",
      "default": true,
      "desc": "是否显示支架"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.7527272727272727,
    1.8668831168831168,
    1.612987012987013
  ],
  "target": [
    0,
    1.166,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(ColorFilter, manifest, container, options);
}

export const Component = ColorFilter;
export { ColorFilter, Viewport3D };
export default ColorFilter;
