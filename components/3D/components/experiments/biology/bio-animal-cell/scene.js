// 3D 交互场景组件：动物细胞结构 (bio-animal-cell)
import { _p, t } from "../../../_shared/runtime.js";

function hv(e) {
  return t.jsx(_p, {
    ...e,
    plant: !1
  });
}
const Scene = hv;

export { Scene };
export default Scene;
