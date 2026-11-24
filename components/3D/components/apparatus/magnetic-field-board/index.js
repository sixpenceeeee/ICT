// 独立 3D 仪器组件入口：磁场显示板 (magnetic-field-board)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { MagneticFieldBoard } from "./component.js";

export const manifest = {
  "id": "magnetic-field-board",
  "exportName": "MagneticFieldBoard",
  "zhName": "磁场显示板",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "白色面板上以铁屑微粒呈现条形/蹄形磁铁磁场分布",
  "defaults": {
    "pattern": "bar",
    "showFilings": true
  },
  "propsSchema": [
    {
      "key": "pattern",
      "type": "string",
      "default": "bar",
      "desc": "'bar' 条形磁铁 / 'horseshoe' 蹄形磁铁"
    },
    {
      "key": "showFilings",
      "type": "boolean",
      "default": true,
      "desc": "是否显示铁屑"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.8181818181818181,
    1.6492207792207791,
    1.7532467532467533
  ],
  "target": [
    0,
    0.8748,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(MagneticFieldBoard, manifest, container, options);
}

export const Component = MagneticFieldBoard;
export { MagneticFieldBoard, Viewport3D };
export default MagneticFieldBoard;
