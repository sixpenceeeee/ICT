import { $f, j } from "../../_shared/runtime.js";

export function BalanceDialScale({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, dial = false, ...rest }) {
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement("group", { position: [0, 0.45, 0] }, j.createElement($f, { ...rest, dial }))
  );
}

export const Component = BalanceDialScale;
export default BalanceDialScale;
