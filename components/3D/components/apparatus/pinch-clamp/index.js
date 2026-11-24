// 独立 3D 仪器组件入口：止水夹 (pinch-clamp)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { PinchClamp } from "./component.js";

export const manifest = {
  "id": "pinch-clamp",
  "exportName": "PinchClamp",
  "zhName": "止水夹",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "塑料簧式管夹：夹体+压臂+上下夹齿+扭簧，夹住一小段两端落地的乳胶管",
  "defaults": {
    "closed": true
  },
  "propsSchema": [
    {
      "key": "closed",
      "type": "boolean",
      "default": true,
      "desc": "夹合状态（true 夹紧 / false 松开）"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.365,
    1.215
  ],
  "target": [
    0,
    0.828,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(PinchClamp, manifest, container, options);
}

export const Component = PinchClamp;
export { PinchClamp, Viewport3D };
export default PinchClamp;
