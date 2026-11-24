// 独立 3D 仪器组件入口：蹄形磁铁 (horseshoe-magnet)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { HorseshoeMagnet } from "./component.js";

export const manifest = {
  "id": "horseshoe-magnet",
  "exportName": "HorseshoeMagnet",
  "zhName": "蹄形磁铁",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "红蓝双极蹄形磁铁（弧形铁氧体磁体）",
  "defaults": {
    "polarity": 1,
    "showLabels": true
  },
  "propsSchema": [
    {
      "key": "polarity",
      "type": "number",
      "default": 1,
      "desc": "1 表示红极在左，-1 表示翻转"
    },
    {
      "key": "showLabels",
      "type": "boolean",
      "default": true,
      "desc": "是否显示极名片"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.5,
    1.215
  ],
  "target": [
    0,
    0.9684,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(HorseshoeMagnet, manifest, container, options);
}

export const Component = HorseshoeMagnet;
export { HorseshoeMagnet, Viewport3D };
export default HorseshoeMagnet;
