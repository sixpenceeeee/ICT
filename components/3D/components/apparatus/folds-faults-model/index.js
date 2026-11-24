// 独立 3D 仪器组件入口：褶皱背斜/向斜与断层地质模型 (folds-faults-model)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { FoldsFaultsModel } from "./component.js";

export const manifest = {
  "id": "folds-faults-model",
  "exportName": "FoldsFaultsModel",
  "zhName": "褶皱背斜/向斜与断层地质模型",
  "category": "geography",
  "categoryZh": "地理天体与地形模型",
  "discipline": "geography",
  "sourceSymbol": "LabBench",
  "author": "extracted",
  "description": "高清多色沉积岩层褶皱挤压弯折与上下盘正/逆断层滑移地质构造剖面模型",
  "defaults": {
    "mode": 0,
    "intensity": 65
  },
  "propsSchema": [
    {
      "key": "mode",
      "type": "number",
      "default": 0,
      "desc": "地质构造模式 0=背斜向斜褶皱 1=正逆断层地垒地堑"
    },
    {
      "key": "intensity",
      "type": "number",
      "default": 65,
      "desc": "地质挤压/错动形变程度 0~100"
    }
  ],
  "showBench": false,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    -0.3,
    4.6,
    12.2
  ],
  "target": [
    0,
    1.2,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "geo-folds-faults"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(FoldsFaultsModel, manifest, container, options);
}

export const Component = FoldsFaultsModel;
export { FoldsFaultsModel, Viewport3D };
export default FoldsFaultsModel;
