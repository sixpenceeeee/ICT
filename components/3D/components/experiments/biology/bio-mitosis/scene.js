// 3D 交互场景组件：有丝分裂中的染色体变化 (bio-mitosis)
import { t, x5 } from "../../../_shared/runtime.js";

function tM(e) {
  return t.jsx(x5, {
    ...e,
    meiosis: !1
  });
}
const Scene = tM;

export { Scene };
export default Scene;
