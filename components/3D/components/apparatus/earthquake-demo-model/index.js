// 独立 3D 仪器组件入口：地震演示模型 (earthquake-demo-model)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { EarthquakeDemoModel } from "./component.js";

export const manifest = {
  "id": "earthquake-demo-model",
  "exportName": "EarthquakeDemoModel",
  "zhName": "地震演示模型",
  "category": "geography",
  "categoryZh": "地理天体与地形模型",
  "discipline": "geography",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "木质底板两地块沿斜断层错动（上盘抬升下盘下降），倾斜房屋与完好房屋对比，附挤压与升降震动箭头",
  "defaults": {
    "offset": 0.12
  },
  "propsSchema": [
    {
      "key": "offset",
      "type": "number",
      "default": 0.12,
      "desc": "断层垂直错距（米，0~0.22）"
    }
  ],
  "showBench": false,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.0636363636363637,
    2.072987012987013,
    2.2792207792207795
  ],
  "target": [
    0,
    1.0724,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(EarthquakeDemoModel, manifest, container, options);
}

export const Component = EarthquakeDemoModel;
export { EarthquakeDemoModel, Viewport3D };
export default EarthquakeDemoModel;
