import { bM, j } from "../../_shared/runtime.js";

export function LiebigCondenser({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, from = [-1.1,1.25,0], to = [1.1,0.55,0], cooling = true, ...rest }) {
  const innerProps = { ...rest, from, to, cooling };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(bM, innerProps)
  );
}

export const Component = LiebigCondenser;
export default LiebigCondenser;
