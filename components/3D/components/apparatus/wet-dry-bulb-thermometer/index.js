// 独立 3D 仪器组件入口：干湿球温度表 (wet-dry-bulb-thermometer)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { WetDryBulbThermometer } from "./component.js";

export const manifest = {
  "id": "wet-dry-bulb-thermometer",
  "exportName": "WetDryBulbThermometer",
  "zhName": "干湿球温度表",
  "category": "geography",
  "categoryZh": "地理天体与地形模型",
  "discipline": "geography",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "木挂板白底刻度，左右并排双温度计（干球/湿球），湿球带纱布套+小水杯+托板，顶部黄铜挂环",
  "defaults": {
    "dryTemp": 24,
    "wetTemp": 18
  },
  "propsSchema": [
    {
      "key": "dryTemp",
      "type": "number",
      "default": 24,
      "desc": "干球温度 0~50℃，驱动左支液柱高度"
    },
    {
      "key": "wetTemp",
      "type": "number",
      "default": 18,
      "desc": "湿球温度 0~50℃，驱动右支液柱高度"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.54,
    1.215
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
  return mountApparatus(WetDryBulbThermometer, manifest, container, options);
}

export const Component = WetDryBulbThermometer;
export { WetDryBulbThermometer, Viewport3D };
export default WetDryBulbThermometer;
