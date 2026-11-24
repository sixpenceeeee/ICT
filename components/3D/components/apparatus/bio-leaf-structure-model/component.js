import { j } from "../../_shared/runtime.js";
import { experimentConfig } from "../../experiments/biology/bio-leaf-structure/model.js";
import { Scene } from "../../experiments/biology/bio-leaf-structure/scene.js";

export function BioLeafStructureModel({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, time, guides = false, onChange, p: pOverride, ...rest }) {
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

export const Component = BioLeafStructureModel;
export default BioLeafStructureModel;
