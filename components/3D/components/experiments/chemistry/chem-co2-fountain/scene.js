// 3D 交互场景组件：碱液吸收二氧化碳形成喷泉 (chem-co2-fountain)
import { RM, j } from "../../../_shared/runtime.js";

const Scene = props => j.createElement(RM, {
  ...props,
  kind: "chem-co2-fountain"
});

export { Scene };
export default Scene;
