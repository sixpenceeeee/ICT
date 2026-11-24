import { P, grp } from "../../_shared/lab-kit.js";

export function CameraModel({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, focus = 0.5, aperture = 0.5, ...rest }) {
  const bellows = 0.12 + focus * 0.14;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.3, 0.24, 0.24], { at: [-0.04, 0.16, 0], kind: "black" }),
    P.box([0.03, 0.2, 0.2], { at: [0.02, 0.16, 0], kind: "darkIron" }),
    Array.from({ length: 4 }, (_, i) =>
      P.tor([0.09 - i * 0.004, 0.008, 6, 24], { key: "bel" + i, at: [0.05 + (i / 3) * bellows, 0.16, 0], rot: [Math.PI / 2, 0, 0], kind: "rubber" })
    ),
    P.cyl([0.075, 0.075, bellows + 0.05, 28], { at: [0.05 + bellows / 2, 0.16, 0], rot: [0, 0, Math.PI / 2], kind: "black" }),
    P.cyl([0.08, 0.08, 0.03, 28], { at: [0.07 + bellows, 0.16, 0], rot: [0, 0, Math.PI / 2], kind: "darkIron" }),
    P.cyl([0.06, 0.06, 0.012, 28], { at: [0.09 + bellows, 0.16, 0], rot: [0, 0, Math.PI / 2], kind: "glass", opacity: 0.55 }),
    P.cyl([0.062, 0.062, 0.008, 28], { at: [0.085 + bellows, 0.16, 0], rot: [0, 0, Math.PI / 2], kind: "steel" }),
    P.cyl([0.02, 0.02, 0.03, 16], { at: [0.02, 0.16, 0], rot: [0, 0, Math.PI / 2], kind: "steel" }),
    P.box([0.06, 0.012, 0.04], { at: [-0.12, 0.29, 0], kind: "steel" }),
    P.cyl([0.02, 0.02, 0.02, 16], { at: [-0.1, 0.3, 0], kind: "brass" }),
    P.box([0.16, 0.12, 0.012], { at: [0.01, 0.16, 0], kind: "frostedGlass", opacity: 0.45 }),
    P.box([0.012, 0.06, 0.02], { at: [-0.02, 0.16, 0], rot: [0, 0, 0.2], kind: "black", opacity: 0.6 }),
    P.cyl([0.025, 0.025, 0.03, 16], { at: [-0.04, 0.03, 0], kind: "steel" }),
    aperture > 0.7 && P.tor([0.05, 0.004, 6, 24], { at: [0.09 + bellows, 0.16, 0], rot: [0, Math.PI / 2, 0], kind: "blue", opacity: 0.4 })
  );
}

export const Component = CameraModel;
export default CameraModel;
