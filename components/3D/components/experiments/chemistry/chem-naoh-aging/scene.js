// 3D 交互场景组件：氢氧化钠变质的探究 (chem-naoh-aging)
import { LM, j } from "../../../_shared/runtime.js";

const Scene = props => j.createElement(LM, {
  ...props,
  kind: "chem-naoh-aging"
});

export { Scene };
export default Scene;
