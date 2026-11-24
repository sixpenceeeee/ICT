import { j, x5 } from "../../_shared/runtime.js";

export function MitosisChromosomeStage({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, stage = 1, guides = false, change, ...rest }) {
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(x5, { ...rest, meiosis: false, p: { stage }, guides, change: change || (() => {}) })
  );
}

export const Component = MitosisChromosomeStage;
export default MitosisChromosomeStage;
