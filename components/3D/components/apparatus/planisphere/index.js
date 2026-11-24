// 独立 3D 仪器组件入口：活动星盘 (planisphere)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { Planisphere } from "./component.js";

export const manifest = {
  "id": "planisphere",
  "exportName": "Planisphere",
  "zhName": "活动星盘",
  "category": "geography",
  "categoryZh": "地理天体与地形模型",
  "discipline": "geography",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "黄铜座立式双圆盘：下层深蓝星图盘（星点+星座连线）+上层镂空地平窗口盘（粗环+辐条+指标片），中轴铆钉可转",
  "defaults": {
    "rotationHour": 8
  },
  "propsSchema": [
    {
      "key": "rotationHour",
      "type": "number",
      "default": 8,
      "desc": "时刻 0~24，驱动上层镂空窗口盘的转盘角"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.6774545454545453,
    1.755194805194805,
    1.4516883116883115
  ],
  "target": [
    0,
    1.1244,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(Planisphere, manifest, container, options);
}

export const Component = Planisphere;
export { Planisphere, Viewport3D };
export default Planisphere;
