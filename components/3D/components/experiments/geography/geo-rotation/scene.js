// 3D 交互场景组件：地球自转与昼夜交替 (geo-rotation)
import { Ku, t } from "../../../_shared/runtime.js";

const b8 = e => t.jsx(Ku, {
  ...e,
  mode: "rotation"
});
const Scene = b8;

export { Scene };
export default Scene;
