// 独立 3D 仪器组件入口：昆虫生活史标本 (insect-life-specimen)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { InsectLifeSpecimen } from "./component.js";

export const manifest = {
  "id": "insect-life-specimen",
  "exportName": "InsectLifeSpecimen",
  "zhName": "昆虫生活史标本",
  "category": "biology",
  "categoryZh": "生物解剖与显微模型",
  "discipline": "biology",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "家蚕生活史标本盒四格：卵（桑叶上卵粒）/幼虫（9节S弯蚕体）/蛹（三节纺锤）/成虫（双对翅蚕蛾），玻璃面盖",
  "defaults": {
    "stage": 3
  },
  "propsSchema": [
    {
      "key": "stage",
      "type": "number",
      "default": 3,
      "desc": "红点+铜针高亮的虫态（0卵/1幼虫/2蛹/3成虫）"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.32,
    1.215
  ],
  "target": [
    0,
    0.7812,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(InsectLifeSpecimen, manifest, container, options);
}

export const Component = InsectLifeSpecimen;
export { InsectLifeSpecimen, Viewport3D };
export default InsectLifeSpecimen;
