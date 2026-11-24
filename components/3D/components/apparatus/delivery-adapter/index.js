// 独立 3D 仪器组件入口：牛角管 (delivery-adapter)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { DeliveryAdapter } from "./component.js";

export const manifest = {
  "id": "delivery-adapter",
  "exportName": "DeliveryAdapter",
  "zhName": "牛角管",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "玻璃弯管：一端长直管贴地，弯折成上翘出液短嘴，管口斜切带椭圆沿",
  "defaults": {
    "length": 0.26,
    "bendAngle": 115,
    "radius": 0.009
  },
  "propsSchema": [
    {
      "key": "length",
      "type": "number",
      "default": 0.26,
      "desc": "长直管长（米）"
    },
    {
      "key": "bendAngle",
      "type": "number",
      "default": 115,
      "desc": "弯折内角（度，常规110~120）"
    },
    {
      "key": "radius",
      "type": "number",
      "default": 0.009,
      "desc": "管外径半径（米）"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.34,
    1.215
  ],
  "target": [
    0,
    0.802,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(DeliveryAdapter, manifest, container, options);
}

export const Component = DeliveryAdapter;
export { DeliveryAdapter, Viewport3D };
export default DeliveryAdapter;
