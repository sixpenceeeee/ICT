// 3D 交互场景组件：减数分裂中的染色体分离 (bio-meiosis)
import { t, x5 } from "../../../_shared/runtime.js";

function sM(e) {
  return t.jsx(x5, {
    ...e,
    meiosis: !0
  });
}
const Scene = sM;

export { Scene };
export default Scene;
