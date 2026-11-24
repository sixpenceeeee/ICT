import { j, x5 } from "../../_shared/runtime.js";

export function MeiosisChromosomeStage({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, stage = 1, guides = false, change, ...rest }) {
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(x5, { ...rest, meiosis: true, p: { stage }, guides, change: change || (() => {}) })
  );
}

export const Component = MeiosisChromosomeStage;
export default MeiosisChromosomeStage;
