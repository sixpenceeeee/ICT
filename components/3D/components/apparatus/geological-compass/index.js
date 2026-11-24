// 独立 3D 仪器组件入口：地质罗盘 (geological-compass)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { GeologicalCompass } from "./component.js";

export const manifest = {
  "id": "geological-compass",
  "exportName": "GeologicalCompass",
  "zhName": "地质罗盘",
  "category": "geography",
  "categoryZh": "地理天体与地形模型",
  "discipline": "geography",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "方形黄铜翻盖罗盘：盖内镜面、方位刻度圈、红钢磁针、角部水准泡、侧倾角仪半圆刻度与指针",
  "defaults": {
    "lidOpen": 1.8,
    "needle": 0.4
  },
  "propsSchema": [
    {
      "key": "lidOpen",
      "type": "number",
      "default": 1.8,
      "desc": "翻盖开角（弧度，0合盖，默认1.8）"
    },
    {
      "key": "needle",
      "type": "number",
      "default": 0.4,
      "desc": "磁针方位（弧度）"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.355,
    1.215
  ],
  "target": [
    0,
    0.8176,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(GeologicalCompass, manifest, container, options);
}

export const Component = GeologicalCompass;
export { GeologicalCompass, Viewport3D };
export default GeologicalCompass;
