// 独立 3D 仪器组件入口：高分辨率月相 3D 月球模型 (moon-sphere)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { MoonSphere } from "./component.js";

export const manifest = {
  "id": "moon-sphere",
  "exportName": "MoonSphere",
  "zhName": "高分辨率月相 3D 月球模型",
  "category": "geography",
  "categoryZh": "地理天体与地形模型",
  "discipline": "geography",
  "sourceSymbol": "Vm",
  "author": "extracted",
  "description": "叠加真实月表全彩图与 LOLA 地形法线高程贴图呈现清晰环形山阴影与地球照灰光的 3D 月球",
  "defaults": {
    "radius": 1.65,
    "light": [
      0.85,
      0.2,
      0.5
    ],
    "observer": false
  },
  "propsSchema": [
    {
      "key": "radius",
      "type": "number",
      "default": 1.65,
      "desc": "月球半径"
    },
    {
      "key": "light",
      "type": "vec3",
      "default": [
        0.85,
        0.2,
        0.5
      ],
      "desc": "日光照射方向向量（控制盈亏月相）"
    },
    {
      "key": "observer",
      "type": "boolean",
      "default": false,
      "desc": "是否为地球观测扁平圆盘模式"
    }
  ],
  "showBench": false,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0,
    1.6,
    5.2
  ],
  "target": [
    0,
    0,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "geo-moon-phases"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(MoonSphere, manifest, container, options);
}

export const Component = MoonSphere;
export { MoonSphere, Viewport3D };
export default MoonSphere;
