// 独立 3D 仪器组件入口：地质剖面底层方基座 (terrain-block)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { TerrainBlock } from "./component.js";

export const manifest = {
  "id": "terrain-block",
  "exportName": "TerrainBlock",
  "zhName": "地质剖面底层方基座",
  "category": "geography",
  "categoryZh": "地理天体与地形模型",
  "discipline": "geography",
  "sourceSymbol": "kn",
  "author": "extracted",
  "description": "地貌与海底地形实验常用的深海蓝灰地质剖面基岩托座",
  "defaults": {
    "width": 4.5,
    "depth": 2.8,
    "top": 0.4,
    "thickness": 0.5,
    "color": "#203745"
  },
  "propsSchema": [
    {
      "key": "width",
      "type": "number",
      "default": 4.5,
      "desc": "基座长度"
    },
    {
      "key": "depth",
      "type": "number",
      "default": 2.8,
      "desc": "基座纵深"
    },
    {
      "key": "thickness",
      "type": "number",
      "default": 0.5,
      "desc": "地质底座厚度"
    }
  ],
  "showBench": false,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    3.2,
    3.2,
    5.8
  ],
  "target": [
    0,
    0.2,
    0
  ],
  "usedInCount": 10,
  "usedInExperiments": [
    "geo-contours",
    "geo-plates",
    "geo-erosion",
    "geo-ocean",
    "geo-fronts",
    "geo-breezes",
    "geo-folds-faults",
    "geo-alluvial-fan",
    "geo-groundwater",
    "geo-ocean-currents"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(TerrainBlock, manifest, container, options);
}

export const Component = TerrainBlock;
export { TerrainBlock, Viewport3D };
export default TerrainBlock;
