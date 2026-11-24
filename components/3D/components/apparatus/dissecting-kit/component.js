import { P, grp } from "../../_shared/lab-kit.js";

export function DissectingKit({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.7, 0.02, 0.34], { at: [0, 0.01, 0], kind: "rubber" }),
    P.box([0.66, 0.006, 0.3], { at: [0, 0.023, 0], kind: "darkWood" }),
    P.cyl([0.014, 0.014, 0.3, 12], { at: [-0.2, 0.05, 0.08], rot: [0, 0, Math.PI / 2], kind: "steel" }),
    P.box([0.06, 0.012, 0.03], { at: [-0.02, 0.05, 0.08], rot: [0, 0, 0.12], kind: "chrome" }),
    P.cyl([0.012, 0.012, 0.22, 10], { at: [0.06, 0.05, -0.08], rot: [0, 0.4, Math.PI / 2], kind: "steel" }),
    P.cyl([0.012, 0.012, 0.22, 10], { at: [0.08, 0.05, -0.02], rot: [0, -0.4, Math.PI / 2], kind: "steel" }),
    P.tor([0.03, 0.008, 8, 20, Math.PI * 1.4], { at: [0.2, 0.05, -0.08], rot: [0, 0, 0.3], kind: "steel" }),
    P.tor([0.03, 0.008, 8, 20, Math.PI * 1.4], { at: [0.21, 0.05, -0.02], rot: [0, 0, -0.3], kind: "steel" }),
    P.cyl([0.008, 0.008, 0.26, 8], { at: [0.04, 0.05, 0.12], rot: [0, 0, Math.PI / 2], kind: "steel" }),
    P.cone([0.006, 0.03, 10], { at: [0.18, 0.05, 0.12], rot: [0, 0, -Math.PI / 2], kind: "steel" }),
    P.cyl([0.012, 0.012, 0.26, 8], { at: [-0.02, 0.05, -0.12], rot: [0, 0, Math.PI / 2], kind: "steel" }),
    P.box([0.05, 0.01, 0.02], { at: [-0.16, 0.05, -0.12], kind: "steel" })
  );
}

export const Component = DissectingKit;
export default DissectingKit;
