// 3D 交互场景组件：地球公转与四季 (geo-seasons)
import { Ku, t } from "../../../_shared/runtime.js";

const v8 = e => t.jsx(Ku, {
  ...e,
  mode: "seasons"
});
const Scene = v8;

export { Scene };
export default Scene;
