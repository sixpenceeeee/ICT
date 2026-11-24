// 独立 3D 仪器组件入口：布氏漏斗 (buchner-funnel)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { BuchnerFunnel } from "./component.js";

export const manifest = {
  "id": "buchner-funnel",
  "exportName": "BuchnerFunnel",
  "zhName": "布氏漏斗",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "带多孔瓷板与下管的布氏漏斗",
  "defaults": {},
  "propsSchema": [],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.49,
    1.215
  ],
  "target": [
    0,
    0.958,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(BuchnerFunnel, manifest, container, options);
}

export const Component = BuchnerFunnel;
export { BuchnerFunnel, Viewport3D };
export default BuchnerFunnel;
