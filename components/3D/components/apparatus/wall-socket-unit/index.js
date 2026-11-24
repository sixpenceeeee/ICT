// 独立 3D 仪器组件入口：墙面插座接线端子 (wall-socket-unit)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { WallSocketUnit } from "./component.js";

export const manifest = {
  "id": "wall-socket-unit",
  "exportName": "WallSocketUnit",
  "zhName": "墙面插座接线端子",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": "Tn",
  "author": "extracted",
  "description": "带绝缘导线线槽与黄铜旋钮端子的家庭墙面插座节点",
  "defaults": {},
  "propsSchema": [
    {
      "key": "at",
      "type": "vec3",
      "default": [
        0,
        0,
        0
      ],
      "desc": "位置偏移"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.8,
    2,
    3.6
  ],
  "target": [
    0,
    0.9,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "household-current"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(WallSocketUnit, manifest, container, options);
}

export const Component = WallSocketUnit;
export { WallSocketUnit, Viewport3D };
export default WallSocketUnit;
