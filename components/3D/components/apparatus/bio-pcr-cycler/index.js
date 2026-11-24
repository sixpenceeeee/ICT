// 独立 3D 仪器组件入口：PCR 热循环仪与 DNA 扩增模型 (bio-pcr-cycler)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { BioPCRCycler } from "./component.js";

export const manifest = {
  "id": "bio-pcr-cycler",
  "exportName": "BioPCRCycler",
  "zhName": "PCR 热循环仪与 DNA 扩增模型",
  "category": "biology",
  "categoryZh": "生物解剖与显微模型",
  "discipline": "biology",
  "sourceSymbol": "y",
  "author": "extracted",
  "description": "结合热循环仪 12 孔铝槽 PCR 管阵列与分子尺度引物延伸双链 DNA 的生科仪器模型",
  "defaults": {
    "stage": 2,
    "cycles": 3,
    "primers": 1
  },
  "propsSchema": [
    {
      "key": "stage",
      "type": "number",
      "default": 2,
      "desc": "温度阶段 0=95℃变性 1=55℃退火 2=72℃延伸"
    },
    {
      "key": "cycles",
      "type": "number",
      "default": 3,
      "desc": "PCR 循环次数 (0~15)"
    }
  ],
  "showBench": false,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2.8,
    4.1,
    10.2
  ],
  "target": [
    0.3,
    2.45,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "bio-pcr"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(BioPCRCycler, manifest, container, options);
}

export const Component = BioPCRCycler;
export { BioPCRCycler, Viewport3D };
export default BioPCRCycler;
