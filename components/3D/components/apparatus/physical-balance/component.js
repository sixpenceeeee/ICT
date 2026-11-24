import { P, grp } from "../../_shared/lab-kit.js";

export function PhysicalBalance({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, mass = 35.4, balanced = true, ...rest }) {
  const tilt = balanced ? 0 : 0.06;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.72, 0.06, 0.4], { at: [0, 0.03, 0], kind: "darkWood" }),
    P.cyl([0.05, 0.06, 0.42, 20], { at: [0, 0.27, 0], kind: "brass" }),
    grp(
      { position: [0, 0.5, 0], rotation: [0, 0, tilt] },
      P.box([0.86, 0.035, 0.06], { at: [0, 0, 0], kind: "brass" }),
      P.sph([0.035, 16, 12], { at: [0, 0, 0], kind: "brass" }),
      P.box([0.012, 0.22, 0.012], { at: [0, -0.11, 0.03], kind: "steel" }),
      P.cyl([0.012, 0.012, 0.14, 10], { at: [-0.4, -0.07, 0], kind: "brass" }),
      P.cyl([0.012, 0.012, 0.14, 10], { at: [0.4, -0.07, 0], kind: "brass" }),
      grp(
        { position: [-0.4, -0.16, 0] },
        P.cyl([0.15, 0.15, 0.015, 32], { at: [0, 0, 0], kind: "brass" }),
        P.tor([0.15, 0.008, 6, 32], { at: [0, 0.008, 0], rot: [Math.PI / 2, 0, 0], kind: "brass" }),
        P.cyl([0.06, 0.06, 0.03, 20], { at: [0, 0.02, 0], kind: "steel" })
      ),
      grp(
        { position: [0.4, -0.16, 0] },
        P.cyl([0.15, 0.15, 0.015, 32], { at: [0, 0, 0], kind: "brass" }),
        P.tor([0.15, 0.008, 6, 32], { at: [0, 0.008, 0], rot: [Math.PI / 2, 0, 0], kind: "brass" }),
        P.box([0.07, 0.05, 0.07], { at: [0, 0.04, 0], kind: "brass" }),
        P.box([0.05, 0.03, 0.05], { at: [0.04, 0.08, 0.02], kind: "brass" })
      )
    ),
    P.box([0.16, 0.12, 0.02], { at: [0, 0.36, 0.2], kind: "ivory" }),
    Array.from({ length: 7 }, (_, i) =>
      P.box([0.02, 0.004, 0.006], { key: "sc" + i, at: [-0.06 + i * 0.02, 0.36, 0.212], kind: "black" })
    ),
    mass > 0 && P.box([0.06, 0.02, 0.06], { at: [-0.4, 0.02, 0.12], kind: "ivory" })
  );
}

export const Component = PhysicalBalance;
export default PhysicalBalance;
