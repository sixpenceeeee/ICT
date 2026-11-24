import { Qc, j } from "../../_shared/runtime.js";

export function SolidReagentSample({ at = [0, 0, 0], rotation = [0, 0, 0], kind = "zinc", visible = true, scale = 1.4, ...rest }) {
  const innerProps = { ...rest, at: [0, 0.18, 0], kind, visible, scale: 1.4 };
  return j.createElement(
    "group",
    { position: at, rotation },
    j.createElement(Qc, innerProps)
  );
}

export const Component = SolidReagentSample;
export default SolidReagentSample;
