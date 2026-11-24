// 独立 3D 仪器组件入口：岩石矿物标本 (rock-mineral-specimens)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { RockMineralSpecimens } from "./component.js";

export const manifest = {
  "id": "rock-mineral-specimens",
  "exportName": "RockMineralSpecimens",
  "zhName": "岩石矿物标本",
  "category": "geography",
  "categoryZh": "地理天体与地形模型",
  "discipline": "geography",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "木盒六格分放花岗岩斑晶、玄武岩、石灰岩、石英晶簇、云母片、方解石菱面体，白标签与玻璃面盖",
  "defaults": {},
  "propsSchema": [],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.33,
    1.215
  ],
  "target": [
    0,
    0.7916,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(RockMineralSpecimens, manifest, container, options);
}

export const Component = RockMineralSpecimens;
export { RockMineralSpecimens, Viewport3D };
export default RockMineralSpecimens;
