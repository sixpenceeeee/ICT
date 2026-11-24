// 独立 3D 仪器组件入口：有色气体扩散粒子云 (gas-diffusion-cloud)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { GasDiffusionCloud } from "./component.js";

export const manifest = {
  "id": "gas-diffusion-cloud",
  "exportName": "GasDiffusionCloud",
  "zhName": "有色气体扩散粒子云",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": "Jl",
  "author": "extracted",
  "description": "柔光广告牌粒子渲染的有色气溶胶 / 气体扩散云团",
  "defaults": {
    "amount": 1.5,
    "color": "#a16fbe",
    "height": 1.9,
    "radius": 0.45
  },
  "propsSchema": [
    {
      "key": "amount",
      "type": "number|function",
      "default": 1.5,
      "desc": "气体浓度与散射密度"
    },
    {
      "key": "color",
      "type": "string",
      "default": "#a16fbe",
      "desc": "气体特征色（如碘蒸气紫、NO₂棕红）"
    }
  ],
  "showBench": true,
  "needsTime": true,
  "interactiveToggle": null,
  "camera": [
    2,
    2.4,
    4
  ],
  "target": [
    0,
    1.4,
    0
  ],
  "usedInCount": 3,
  "usedInExperiments": [
    "chem-water-smoke",
    "chem-iodine-sublimation",
    "chem-candle-observation"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(GasDiffusionCloud, manifest, container, options);
}

export const Component = GasDiffusionCloud;
export { GasDiffusionCloud, Viewport3D };
export default GasDiffusionCloud;
