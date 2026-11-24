import { j } from "../../_shared/runtime.js";
import { experimentConfig } from "../../experiments/geography/geo-folds-faults/model.js";
import { Scene } from "../../experiments/geography/geo-folds-faults/scene.js";

export function FoldsFaultsModel({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, time, guides = false, onChange, p: pOverride, ...rest }) {
  const localTime = j.useRef(0);
  const [localState, setLocalState] = j.useState(() => ({ ...(experimentConfig.defaults || {}) }));
  const mergedParams = { ...localState, ...(pOverride || {}), ...rest };
  const handleChange = (k, v) => {
    setLocalState((prev) => ({ ...prev, [k]: v }));
    onChange?.(k, v);
  };
  return j.createElement(
    "group",
    { position: [at[0] + 0, at[1] + 0, at[2] + 0], rotation, scale },
    j.createElement(Scene, {
      p: mergedParams,
      time: time ?? localTime,
      guides,
      change: handleChange,
      drag: () => {},
      release: () => {},
    })
  );
}

export const Component = FoldsFaultsModel;
export default FoldsFaultsModel;
