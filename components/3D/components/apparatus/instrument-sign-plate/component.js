import { Ts, j } from "../../_shared/runtime.js";

export function InstrumentSignPlate({ at = [0, 0, 0], scale = 1, size = [1.9,0.42], lines = ["PRECISION INSTRUMENT","CALIBRATED 1.0%"], rotation = [-0.7853981633974483,0,0], ...rest }) {
  const innerProps = { ...rest, at: [0, 0.32, 0], size, lines, rotation: [-Math.PI / 4, 0, 0] };
  return j.createElement(
    "group",
    { position: at, scale },
    j.createElement(Ts, innerProps)
  );
}

export const Component = InstrumentSignPlate;
export default InstrumentSignPlate;
