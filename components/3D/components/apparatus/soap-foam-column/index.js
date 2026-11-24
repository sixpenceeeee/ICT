// 独立 3D 仪器组件入口：软硬水鉴别皂液泡沫簇 (soap-foam-column)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { SoapFoamColumn } from "./component.js";

export const manifest = {
  "id": "soap-foam-column",
  "exportName": "SoapFoamColumn",
  "zhName": "软硬水鉴别皂液泡沫簇",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": "SM",
  "author": "extracted",
  "description": "60 颗半透乳白肥皂气泡叠加而成的试管泡沫柱（源自 chem-water-hardness）",
  "defaults": {
    "amount": 1
  },
  "propsSchema": [
    {
      "key": "amount",
      "type": "number",
      "default": 1,
      "desc": "泡沫层厚比例 0~1"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.6,
    2,
    3.6
  ],
  "target": [
    0,
    1.05,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "chem-water-hardness"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(SoapFoamColumn, manifest, container, options);
}

export const Component = SoapFoamColumn;
export { SoapFoamColumn, Viewport3D };
export default SoapFoamColumn;
