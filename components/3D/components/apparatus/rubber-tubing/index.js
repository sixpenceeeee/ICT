// 独立 3D 仪器组件入口：乳胶管 (rubber-tubing)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { RubberTubing } from "./component.js";

export const manifest = {
  "id": "rubber-tubing",
  "exportName": "RubberTubing",
  "zhName": "乳胶管",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "灰白橡胶软管自然弯垂的一段：中段下垂弧+两端落地斜段与贴地余量，落点带压扁压痕",
  "defaults": {
    "length": 0.5,
    "color": "#d4d6cf"
  },
  "propsSchema": [
    {
      "key": "length",
      "type": "number",
      "default": 0.5,
      "desc": "管全长（米，决定弧与斜段比例）"
    },
    {
      "key": "color",
      "type": "string",
      "default": "#d4d6cf",
      "desc": "管体颜色"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.37,
    1.215
  ],
  "target": [
    0,
    0.8332,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(RubberTubing, manifest, container, options);
}

export const Component = RubberTubing;
export { RubberTubing, Viewport3D };
export default RubberTubing;
