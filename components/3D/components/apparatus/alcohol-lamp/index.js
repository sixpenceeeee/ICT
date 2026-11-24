// 独立 3D 仪器组件入口：酒精灯 (alcohol-lamp)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { AlcoholLamp } from "./component.js";

export const manifest = {
  "id": "alcohol-lamp",
  "exportName": "AlcoholLamp",
  "zhName": "酒精灯",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": "f0",
  "author": "extracted",
  "description": "含灯体玻璃、酒精液面、灯芯、玻璃灯帽及三层实时摇曳火焰的酒精灯（点击可开关点燃）",
  "defaults": {
    "on": true
  },
  "propsSchema": [
    {
      "key": "on",
      "type": "boolean",
      "default": true,
      "desc": "是否点燃（false 显示玻璃灯帽）"
    },
    {
      "key": "time",
      "type": "object|number",
      "default": null,
      "desc": "用于驱使火焰摇曳的时钟引用"
    }
  ],
  "showBench": true,
  "needsTime": true,
  "interactiveToggle": "on",
  "camera": [
    1.8,
    2.2,
    3.8
  ],
  "target": [
    0,
    1.15,
    0
  ],
  "usedInCount": 6,
  "usedInExperiments": [
    "chem-oxygen",
    "chem-reduction",
    "chem-carbon-sulfuric",
    "chem-ammonia-preparation",
    "chem-alcohol-flame",
    "chem-chlorate-oxygen"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(AlcoholLamp, manifest, container, options);
}

export const Component = AlcoholLamp;
export { AlcoholLamp, Viewport3D };
export default AlcoholLamp;
