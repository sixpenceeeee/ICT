import { wo, j } from "../../_shared/runtime.js";

export function BindingPost({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, positive = true, front = false, ...rest }) {
  const innerProps = { ...rest, at: [0, 0.15, 0], positive, front };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(wo, innerProps)
  );
}

export const Component = BindingPost;
export default BindingPost;
