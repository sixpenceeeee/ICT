// 独立 3D 仪器组件入口：胶头滴管 (dropper-pipette)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { DropperPipette } from "./component.js";

export const manifest = {
  "id": "dropper-pipette",
  "exportName": "DropperPipette",
  "zhName": "胶头滴管",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": "Pn",
  "author": "extracted",
  "description": "硅胶吸囊配细长玻璃尖嘴的可交互滴定滴管",
  "defaults": {},
  "propsSchema": [
    {
      "key": "onClick",
      "type": "function",
      "default": null,
      "desc": "点击滴加回调"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.6,
    2.2,
    3.6
  ],
  "target": [
    0,
    1.15,
    0
  ],
  "usedInCount": 9,
  "usedInExperiments": [
    "bio-leaf-starch",
    "chem-water-smoke",
    "chem-co2",
    "bio-pigments",
    "chem-water-hardness",
    "chem-co2-fountain",
    "chem-hcl-fountain",
    "chem-naoh-aging",
    "chem-sulfate-test"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(DropperPipette, manifest, container, options);
}

export const Component = DropperPipette;
export { DropperPipette, Viewport3D };
export default DropperPipette;
