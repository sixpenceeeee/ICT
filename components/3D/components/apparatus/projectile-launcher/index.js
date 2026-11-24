// 独立 3D 仪器组件入口：平抛与自由落体电磁释放架 (projectile-launcher)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { ProjectileLauncher } from "./component.js";

export const manifest = {
  "id": "projectile-launcher",
  "exportName": "ProjectileLauncher",
  "zhName": "平抛与自由落体电磁释放架",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": "vb",
  "author": "extracted",
  "description": "带重型立柱、横梁及并排平抛枪管与自由落体电磁释放头的物理支架（已归心）",
  "defaults": {
    "height": 1.5,
    "ready": true
  },
  "propsSchema": [
    {
      "key": "height",
      "type": "number",
      "default": 1.5,
      "desc": "水平弹出管口离台面高度"
    },
    {
      "key": "ready",
      "type": "boolean",
      "default": true,
      "desc": "是否处于撞针待击发状态"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2.4,
    2.7,
    4.6
  ],
  "target": [
    0,
    1.45,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "high-phys-projectile"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(ProjectileLauncher, manifest, container, options);
}

export const Component = ProjectileLauncher;
export { ProjectileLauncher, Viewport3D };
export default ProjectileLauncher;
