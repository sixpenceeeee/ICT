// 3D 交互场景组件：氯化氢的溶解与溶液酸性 (chem-hcl-fountain)
import { RM, j } from "../../../_shared/runtime.js";

const Scene = props => j.createElement(RM, {
  ...props,
  kind: "chem-hcl-fountain"
});

export { Scene };
export default Scene;
