// 3D 交互场景组件：木炭分别在空气和氧气中燃烧 (chem-charcoal-burning)
import { BM, j } from "../../../_shared/runtime.js";

const Scene = props => j.createElement(BM, {
  ...props,
  kind: "chem-charcoal-burning"
});

export { Scene };
export default Scene;
