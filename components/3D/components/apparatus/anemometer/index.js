// 独立 3D 仪器组件入口：风向风速仪 (anemometer)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { Anemometer } from "./component.js";

export const manifest = {
  "id": "anemometer",
  "exportName": "Anemometer",
  "zhName": "风向风速仪",
  "category": "geography",
  "categoryZh": "地理天体与地形模型",
  "discipline": "geography",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "三脚架底座+立杆，杆顶风向标（箭头+尾翼+配重）与三杯式风杯组（横臂三杯+动感残影环）",
  "defaults": {
    "windSpeed": 0.5,
    "windDir": 0.3
  },
  "propsSchema": [
    {
      "key": "windSpeed",
      "type": "number",
      "default": 0.5,
      "desc": "风速 0~1.5，驱动风杯组旋转角与残影环浓度"
    },
    {
      "key": "windDir",
      "type": "number",
      "default": 0.3,
      "desc": "风向 0~1（映射整圈），驱动风向标方位"
    }
  ],
  "showBench": false,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.3172727272727272,
    2.7045454545454546,
    2.8227272727272728
  ],
  "target": [
    0,
    1.478,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(Anemometer, manifest, container, options);
}

export const Component = Anemometer;
export { Anemometer, Viewport3D };
export default Anemometer;
