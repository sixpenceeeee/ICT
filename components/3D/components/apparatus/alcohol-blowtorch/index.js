// 独立 3D 仪器组件入口：酒精喷灯 (alcohol-blowtorch)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { AlcoholBlowtorch } from "./component.js";

export const manifest = {
  "id": "alcohol-blowtorch",
  "exportName": "AlcoholBlowtorch",
  "zhName": "酒精喷灯",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "座式酒精喷灯，含预热盘、喷管与空气调节",
  "defaults": {
    "on": true,
    "flameSize": 1
  },
  "propsSchema": [
    {
      "key": "on",
      "type": "boolean",
      "default": true,
      "desc": "是否点燃"
    },
    {
      "key": "flameSize",
      "type": "number",
      "default": 1,
      "desc": "火焰大小"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.6021818181818182,
    1.6435064935064936,
    1.2903896103896104
  ],
  "target": [
    0,
    1.0828,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(AlcoholBlowtorch, manifest, container, options);
}

export const Component = AlcoholBlowtorch;
export { AlcoholBlowtorch, Viewport3D };
export default AlcoholBlowtorch;
