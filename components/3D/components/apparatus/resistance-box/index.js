// 独立 3D 仪器组件入口：电阻箱 (resistance-box)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { ResistanceBox } from "./component.js";

export const manifest = {
  "id": "resistance-box",
  "exportName": "ResistanceBox",
  "zhName": "电阻箱",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "四旋钮十进式电阻箱（0~9999 Ω），四个旋钮指针随读数联动的标准课标器材",
  "defaults": {
    "value": 1234,
    "terminals": true
  },
  "propsSchema": [
    {
      "key": "value",
      "type": "number",
      "default": 1234,
      "desc": "电阻值 (Ω)，按四位十进拆到四个旋钮"
    },
    {
      "key": "terminals",
      "type": "boolean",
      "default": true,
      "desc": "是否显示红黑接线柱"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.8345454545454545,
    1.6948051948051948,
    1.7883116883116883
  ],
  "target": [
    0,
    0.906,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(ResistanceBox, manifest, container, options);
}

export const Component = ResistanceBox;
export { ResistanceBox, Viewport3D };
export default ResistanceBox;
