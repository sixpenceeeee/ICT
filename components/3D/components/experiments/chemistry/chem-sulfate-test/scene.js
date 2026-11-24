// 3D 交互场景组件：检验粗盐溶液中的硫酸根离子 (chem-sulfate-test)
import { LM, j } from "../../../_shared/runtime.js";

const Scene = props => j.createElement(LM, {
  ...props,
  kind: "chem-sulfate-test"
});

export { Scene };
export default Scene;
