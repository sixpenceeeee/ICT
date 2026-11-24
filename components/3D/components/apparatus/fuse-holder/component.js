import { P, grp } from "../../_shared/lab-kit.js";

export function FuseHolder({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, blown = false, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.5, 0.05, 0.2], { at: [0, 0.025, 0], kind: "bakelite" }),
    P.box([0.06, 0.1, 0.12], { at: [-0.19, 0.1, 0], kind: "brass" }),
    P.box([0.06, 0.1, 0.12], { at: [0.19, 0.1, 0], kind: "brass" }),
    P.cyl([0.05, 0.05, 0.36, 24], { at: [0, 0.14, 0], rot: [0, 0, Math.PI / 2], kind: "glass" }),
    P.cyl([0.035, 0.035, 0.03, 20], { at: [-0.16, 0.14, 0], rot: [0, 0, Math.PI / 2], kind: "brass" }),
    P.cyl([0.035, 0.035, 0.03, 20], { at: [0.16, 0.14, 0], rot: [0, 0, Math.PI / 2], kind: "brass" }),
    !blown && P.cyl([0.004, 0.004, 0.3, 8], { at: [0, 0.14, 0], rot: [0, 0, Math.PI / 2], kind: "steel" }),
    blown && P.cyl([0.004, 0.004, 0.13, 8], { at: [-0.08, 0.14, 0], rot: [0, 0, Math.PI / 2], kind: "darkIron" }),
    blown && P.sph([0.014, 10, 8], { at: [0.01, 0.14, 0], kind: "black" }),
    P.cyl([0.02, 0.02, 0.08, 12], { at: [-0.25, 0.09, 0], rot: [0, 0, Math.PI / 2], kind: "red" }),
    P.cyl([0.02, 0.02, 0.08, 12], { at: [0.25, 0.09, 0], rot: [0, 0, Math.PI / 2], kind: "black" })
  );
}

export const Component = FuseHolder;
export default FuseHolder;
