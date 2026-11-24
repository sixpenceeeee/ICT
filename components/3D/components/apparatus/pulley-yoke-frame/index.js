// 独立 3D 仪器组件入口：滑轮组 U 形穿线挂架 (pulley-yoke-frame)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { PulleyYokeFrame } from "./component.js";

export const manifest = {
  "id": "pulley-yoke-frame",
  "exportName": "PulleyYokeFrame",
  "zhName": "滑轮组 U 形穿线挂架",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": "Mf",
  "author": "extracted",
  "description": "滑轮组上下连接双吊杆与挂轴的 U 形金属挂架",
  "defaults": {
    "up": true
  },
  "propsSchema": [
    {
      "key": "up",
      "type": "boolean",
      "default": true,
      "desc": "挂环朝上/朝下方向"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.6,
    2,
    3.6
  ],
  "target": [
    0,
    1,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "pulley-block"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(PulleyYokeFrame, manifest, container, options);
}

export const Component = PulleyYokeFrame;
export { PulleyYokeFrame, Viewport3D };
export default PulleyYokeFrame;
