import { Dj, j } from "../../_shared/runtime.js";

export function TestTubeClamp({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, width = 0.8, ...rest }) {
  const innerProps = { ...rest, at: [0, 0.15, 0], width };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(Dj, innerProps)
  );
}

export const Component = TestTubeClamp;
export default TestTubeClamp;
