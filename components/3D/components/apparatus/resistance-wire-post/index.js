// 独立 3D 仪器组件入口：电阻丝固定接线立柱 (resistance-wire-post)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { ResistanceWirePost } from "./component.js";

export const manifest = {
  "id": "resistance-wire-post",
  "exportName": "ResistanceWirePost",
  "zhName": "电阻丝固定接线立柱",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": "s2",
  "author": "extracted",
  "description": "带旋钮压线卡头与正极接线柱的金属丝导轨立柱（已归心）",
  "defaults": {
    "color": "#b79c72"
  },
  "propsSchema": [
    {
      "key": "color",
      "type": "string",
      "default": "#b79c72",
      "desc": "压线块金属色"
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
    0.95,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "high-phys-resistivity"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(ResistanceWirePost, manifest, container, options);
}

export const Component = ResistanceWirePost;
export { ResistanceWirePost, Viewport3D };
export default ResistanceWirePost;
