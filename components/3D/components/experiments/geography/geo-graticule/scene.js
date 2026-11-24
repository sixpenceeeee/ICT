// 3D 交互场景组件：地球仪与经纬网定位 (geo-graticule)
import { Ku, t } from "../../../_shared/runtime.js";

const y8 = e => t.jsx(Ku, {
  ...e,
  mode: "graticule"
});
const Scene = y8;

export { Scene };
export default Scene;
