// 独立 3D 仪器组件入口：土壤采样观察工具 (soil-sampling-kit)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { SoilSamplingKit } from "./component.js";

export const manifest = {
  "id": "soil-sampling-kit",
  "exportName": "SoilSamplingKit",
  "zhName": "土壤采样观察工具",
  "category": "geography",
  "categoryZh": "地理天体与地形模型",
  "discipline": "geography",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "帆布卷袋摊开分格摆放：方头铁锹（D字柄）+手铲+三只自封采样袋（内装三色土块）+pH试纸盒（四色试纸）+标签笔+记录卡，layout 切换卷起/摊开",
  "defaults": {
    "layout": "open"
  },
  "propsSchema": [
    {
      "key": "layout",
      "type": "string",
      "default": "open",
      "desc": "摆放状态：open 摊开 / rolled 卷起，默认 open"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.6136363636363636,
    1.3844155844155845,
    1.314935064935065
  ],
  "target": [
    0,
    0.802,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(SoilSamplingKit, manifest, container, options);
}

export const Component = SoilSamplingKit;
export { SoilSamplingKit, Viewport3D };
export default SoilSamplingKit;
