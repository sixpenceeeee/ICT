import { $j, j } from "../../_shared/runtime.js";

export function MoleculeBallCluster({ at = [0, 0, 0], rotation = [0, 0, 0], atoms = { H: 2, O: 1 }, scale = 1.8, ...rest }) {
  return j.createElement(
    "group",
    { position: [at[0], at[1] + 0.35, at[2]], rotation },
    j.createElement($j, { ...rest, atoms, at: [0, 0, 0], scale })
  );
}

export const Component = MoleculeBallCluster;
export default MoleculeBallCluster;
