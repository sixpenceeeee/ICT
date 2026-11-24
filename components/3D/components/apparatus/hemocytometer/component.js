import { P, grp } from "../../_shared/lab-kit.js";

export function Hemocytometer({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, grid = true, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.76, 0.012, 0.26], { at: [0, 0.006, 0], kind: "glass" }),
    P.box([0.24, 0.004, 0.24], { at: [-0.02, 0.014, 0], kind: "glass", opacity: 0.5 }),
    grid && Array.from({ length: 9 }, (_, i) =>
      P.box([0.004, 0.002, 0.2], { key: "gv" + i, at: [-0.14 + i * 0.03, 0.017, 0], kind: "black", opacity: 0.65 })
    ),
    grid && Array.from({ length: 9 }, (_, i) =>
      P.box([0.2, 0.002, 0.004], { key: "gh" + i, at: [-0.02, 0.017, -0.1 + i * 0.025], kind: "black", opacity: 0.65 })
    ),
    P.box([0.24, 0.004, 0.24], { at: [0.2, 0.016, 0], kind: "glass", opacity: 0.45 }),
    P.cyl([0.05, 0.05, 0.006, 28], { at: [-0.02, 0.019, 0], kind: "water", color: "#cfe6d0", opacity: 0.55 }),
    P.cap([0.011, 0.26, 8, 14], { at: [0.28, 0.12, 0.14], rot: [0, 0, 0.9], kind: "glass" }),
    P.sph([0.03, 16, 12], { at: [0.34, 0.2, 0.14], kind: "rubber" })
  );
}

export const Component = Hemocytometer;
export default Hemocytometer;
