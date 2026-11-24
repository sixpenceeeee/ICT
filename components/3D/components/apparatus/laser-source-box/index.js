// 独立 3D 仪器组件入口：光学单色激光准直光源 (laser-source-box)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { LaserSourceBox } from "./component.js";

export const manifest = {
  "id": "laser-source-box",
  "exportName": "LaserSourceBox",
  "zhName": "光学单色激光准直光源",
  "category": "optics",
  "categoryZh": "光学仪器",
  "discipline": "physics",
  "sourceSymbol": "R",
  "author": "extracted",
  "description": "金属底座立柱与带出光准直狭缝端口的可调色实验室光源盒（源自 prism）",
  "defaults": {
    "color": "#ff554b"
  },
  "propsSchema": [
    {
      "key": "color",
      "type": "string",
      "default": "#ff554b",
      "desc": "射出激光光束波长色"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.9,
    2.2,
    3.8
  ],
  "target": [
    0,
    1.25,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "prism"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(LaserSourceBox, manifest, container, options);
}

export const Component = LaserSourceBox;
export { LaserSourceBox, Viewport3D };
export default LaserSourceBox;
