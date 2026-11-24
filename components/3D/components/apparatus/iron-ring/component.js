import { P, grp } from "../../_shared/lab-kit.js";

export function IronRing({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, radius = 0.14, ...rest }) {
  const r = Math.max(0.08, Math.min(0.22, radius));
  return grp(
    { position: at, rotation, scale, ...rest },
    P.tor([r, 0.012, 8, 44], { at: [0, 0.3, 0], rot: [Math.PI / 2, 0, 0], kind: "darkIron" }),
    P.box([0.03, 0.03, r + 0.1], { at: [0, 0.3, -(r + 0.05) / 2 - 0.02], kind: "darkIron" }),
    P.cyl([0.02, 0.02, 0.1, 12], { at: [0, 0.3, -r - 0.08], rot: [Math.PI / 2, 0, 0], kind: "steel" }),
    P.box([0.06, 0.06, 0.06], { at: [0, 0.3, -r - 0.14], kind: "bakelite" }),
    P.box([0.04, 0.02, 0.1], { at: [0, 0.28, 0], kind: "steel" })
  );
}

export const Component = IronRing;
export default IronRing;
