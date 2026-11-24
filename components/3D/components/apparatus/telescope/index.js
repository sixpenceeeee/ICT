// 独立 3D 仪器组件入口：天文望远镜 (telescope)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { Telescope } from "./component.js";

export const manifest = {
  "id": "telescope",
  "exportName": "Telescope",
  "zhName": "天文望远镜",
  "category": "optics",
  "categoryZh": "光学仪器",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "三脚架、镜筒、目镜与寻星镜组成的折射望远镜",
  "defaults": {
    "tilt": 0.35
  },
  "propsSchema": [
    {
      "key": "tilt",
      "type": "number",
      "default": 0.35,
      "desc": "镜筒俯仰角 (rad)"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.3172727272727272,
    2.7045454545454546,
    2.8227272727272728
  ],
  "target": [
    0,
    1.478,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(Telescope, manifest, container, options);
}

export const Component = Telescope;
export { Telescope, Viewport3D };
export default Telescope;
