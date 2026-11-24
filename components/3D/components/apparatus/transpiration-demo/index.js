// 独立 3D 仪器组件入口：蒸腾作用演示器 (transpiration-demo)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { TranspirationDemo } from "./component.js";

export const manifest = {
  "id": "transpiration-demo",
  "exportName": "TranspirationDemo",
  "zhName": "蒸腾作用演示器",
  "category": "biology",
  "categoryZh": "生物解剖与显微模型",
  "discipline": "biology",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "带叶枝条经软木塞插在玻璃量管上，油膜封液面，transpired 驱动液面沿固定刻度下降、红色指针随动",
  "defaults": {
    "transpired": 0.35
  },
  "propsSchema": [
    {
      "key": "transpired",
      "type": "number",
      "default": 0.35,
      "desc": "已蒸腾水量 0~1，驱动量管液面高度与红色读数指针"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.575,
    1.215
  ],
  "target": [
    0,
    1.0464,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(TranspirationDemo, manifest, container, options);
}

export const Component = TranspirationDemo;
export { TranspirationDemo, Viewport3D };
export default TranspirationDemo;
