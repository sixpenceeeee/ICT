// 独立 3D 仪器组件入口：性状分离比模拟实验装置 (segregation-ratio-kit)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { SegregationRatioKit } from "./component.js";

export const manifest = {
  "id": "segregation-ratio-kit",
  "exportName": "SegregationRatioKit",
  "zhName": "性状分离比模拟实验装置",
  "category": "biology",
  "categoryZh": "生物解剖与显微模型",
  "discipline": "biology",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "甲/乙两只小桶各装红白两色彩球（约3:1），桶底为轴可倾斜倒球，前侧托盘承接，演示性状分离比",
  "defaults": {
    "ballCount": 12,
    "tilt": 0
  },
  "propsSchema": [
    {
      "key": "ballCount",
      "type": "number",
      "default": 12,
      "desc": "每桶彩球数（4~16，红白约3:1）"
    },
    {
      "key": "tilt",
      "type": "number",
      "default": 0,
      "desc": "两桶倾斜倒球程度（0~1）"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.395,
    1.215
  ],
  "target": [
    0,
    0.8592,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(SegregationRatioKit, manifest, container, options);
}

export const Component = SegregationRatioKit;
export { SegregationRatioKit, Viewport3D };
export default SegregationRatioKit;
