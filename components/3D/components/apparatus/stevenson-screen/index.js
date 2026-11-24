// 独立 3D 仪器组件入口：百叶箱 (stevenson-screen)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { StevensonScreen } from "./component.js";

export const manifest = {
  "id": "stevenson-screen",
  "exportName": "StevensonScreen",
  "zhName": "百叶箱",
  "category": "geography",
  "categoryZh": "地理天体与地形模型",
  "discipline": "geography",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "白色百叶箱：双层错缝百叶条四壁+可开双层门盖+四条支腿+箱内小仪器+顶部双层盖与烟囱帽",
  "defaults": {
    "doorOpen": false
  },
  "propsSchema": [
    {
      "key": "doorOpen",
      "type": "boolean",
      "default": false,
      "desc": "门盖开合，true 时门盖绕左缘铰链向外翻开露出箱内"
    }
  ],
  "showBench": false,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.9973636363636361,
    2.22987012987013,
    2.137207792207792
  ],
  "target": [
    0,
    1.3012000000000001,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(StevensonScreen, manifest, container, options);
}

export const Component = StevensonScreen;
export { StevensonScreen, Viewport3D };
export default StevensonScreen;
