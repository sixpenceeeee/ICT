import { P, grp } from "../../_shared/lab-kit.js";

export function Crucible({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, covered = true, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.22, 0.15, 0.22, 36, 1, true], { at: [0, 0.11, 0], kind: "porcelain" }),
    P.disc([0.15, 36], { at: [0, 0.003, 0], rot: [-Math.PI / 2, 0, 0], kind: "porcelain" }),
    P.tor([0.22, 0.012, 8, 36], { at: [0, 0.22, 0], rot: [Math.PI / 2, 0, 0], kind: "porcelain" }),
    P.cyl([0.19, 0.19, 0.05, 36], { at: [0, 0.06, 0], kind: "soil" }),
    covered && P.cyl([0.23, 0.2, 0.05, 36, 1, true], { at: [0, 0.25, 0], kind: "porcelain" }),
    covered && P.cyl([0.03, 0.03, 0.04, 16], { at: [0, 0.29, 0], kind: "porcelain" })
  );
}

export const Component = Crucible;
export default Crucible;
