// 3D 交互场景组件：硫分别在空气和氧气中燃烧 (chem-sulfur-burning)
import { BM, j } from "../../../_shared/runtime.js";

const Scene = props => j.createElement(BM, {
  ...props,
  kind: "chem-sulfur-burning"
});

export { Scene };
export default Scene;
