// 独立 3D 仪器组件入口：急救箱 (first-aid-kit)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { FirstAidKit } from "./component.js";

export const manifest = {
  "id": "first-aid-kit",
  "exportName": "FirstAidKit",
  "zhName": "急救箱",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "白色急救箱：红十字标志+提手+黄铜搭扣+后沿铰链，开盖露出红色内衬与纱布盒",
  "defaults": {
    "lidOpen": 0
  },
  "propsSchema": [
    {
      "key": "lidOpen",
      "type": "number",
      "default": 0,
      "desc": "开盖程度 0~1，绕后沿上翻"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.42,
    1.215
  ],
  "target": [
    0,
    0.8852,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(FirstAidKit, manifest, container, options);
}

export const Component = FirstAidKit;
export { FirstAidKit, Viewport3D };
export default FirstAidKit;
