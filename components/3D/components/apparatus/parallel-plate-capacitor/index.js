// 独立 3D 仪器组件入口：平行板电容器 (parallel-plate-capacitor)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { ParallelPlateCapacitor } from "./component.js";

export const manifest = {
  "id": "parallel-plate-capacitor",
  "exportName": "ParallelPlateCapacitor",
  "zhName": "平行板电容器",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "间距可调的平行板电容器，附刻度导轨与接线柱",
  "defaults": {
    "gap": 0.18,
    "voltage": 0
  },
  "propsSchema": [
    {
      "key": "gap",
      "type": "number",
      "default": 0.18,
      "desc": "两板间距 (m)"
    },
    {
      "key": "voltage",
      "type": "number",
      "default": 0,
      "desc": "是否加电压（板间显示电场）"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.7363636363636363,
    1.7012987012987013,
    1.577922077922078
  ],
  "target": [
    0,
    1.01,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(ParallelPlateCapacitor, manifest, container, options);
}

export const Component = ParallelPlateCapacitor;
export { ParallelPlateCapacitor, Viewport3D };
export default ParallelPlateCapacitor;
