import { P, grp } from "../../_shared/lab-kit.js";

export function Magnifier({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, tilt = 0.5, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    grp(
      { position: [0, 0.1, 0], rotation: [tilt, 0, 0] },
      P.tor([0.16, 0.018, 12, 44], { kind: "brass" }),
      P.sph([0.55, 48, 32], { scl: [0.29, 0.29, 0.07], kind: "glass" }),
      P.cyl([0.018, 0.018, 0.26, 14], { at: [0, -0.28, 0], kind: "darkWood" }),
      P.cyl([0.024, 0.024, 0.06, 16], { at: [0, -0.14, 0], kind: "brass" })
    )
  );
}

export const Component = Magnifier;
export default Magnifier;
