import { D5, j } from "../../_shared/runtime.js";

export function WireGauzeRing({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, radius = 0.7, ...rest }) {
  const innerProps = { ...rest, at: [0, 0, 0], radius };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(D5, innerProps)
  );
}

export const Component = WireGauzeRing;
export default WireGauzeRing;
