// 独立 3D 仪器组件入口：校园自动气象观测系统 (weather-station)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { WeatherStation } from "./component.js";

export const manifest = {
  "id": "weather-station",
  "exportName": "WeatherStation",
  "zhName": "校园自动气象观测系统",
  "category": "geography",
  "categoryZh": "地理天体与地形模型",
  "discipline": "geography",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "混凝土基座+立杆集成站：顶部风向标+三杯风速杯，中部南倾太阳能板+百叶辐射罩，下部主机盒（液晶屏+状态灯+键盘）",
  "defaults": {
    "online": true,
    "windSpeed": 0.4,
    "windDir": 0.2
  },
  "propsSchema": [
    {
      "key": "online",
      "type": "boolean",
      "default": true,
      "desc": "在线状态，驱动液晶屏绿色数据条/离线黑屏与状态指示灯颜色"
    },
    {
      "key": "windSpeed",
      "type": "number",
      "default": 0.4,
      "desc": "风速 0~1.5，驱动顶部风杯组旋转角与残影环"
    },
    {
      "key": "windDir",
      "type": "number",
      "default": 0.2,
      "desc": "风向 0~1（映射整圈），驱动顶部风向标方位"
    }
  ],
  "showBench": false,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.5242727272727274,
    3.011688311688312,
    3.2662987012987017
  ],
  "target": [
    0,
    1.5924,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(WeatherStation, manifest, container, options);
}

export const Component = WeatherStation;
export { WeatherStation, Viewport3D };
export default WeatherStation;
