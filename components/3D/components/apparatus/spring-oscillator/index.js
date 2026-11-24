// 独立 3D 仪器组件入口：弹簧振子 (spring-oscillator)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { SpringOscillator } from "./component.js";

export const manifest = {
  "id": "spring-oscillator",
  "exportName": "SpringOscillator",
  "zhName": "弹簧振子",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "立柱支架、螺旋弹簧与配重球组成的弹簧振子",
  "defaults": {
    "stretch": 0.6
  },
  "propsSchema": [
    {
      "key": "stretch",
      "type": "number",
      "default": 0.6,
      "desc": "弹簧伸长量 (0~1)"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.129090909090909,
    2.425324675324675,
    2.4194805194805196
  ],
  "target": [
    0,
    1.374,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(SpringOscillator, manifest, container, options);
}

export const Component = SpringOscillator;
export { SpringOscillator, Viewport3D };
export default SpringOscillator;
