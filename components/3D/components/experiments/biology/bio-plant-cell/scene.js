// 3D 交互场景组件：植物细胞结构 (bio-plant-cell)
import { _p, t } from "../../../_shared/runtime.js";

function uv(e) {
  return t.jsx(_p, {
    ...e,
    plant: !0
  });
}
const Scene = uv;

export { Scene };
export default Scene;
