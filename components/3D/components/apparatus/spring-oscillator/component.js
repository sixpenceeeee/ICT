import { P, grp } from "../../_shared/lab-kit.js";

export function SpringOscillator({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, stretch = 0.6, ...rest }) {
  const coils = Array.from({ length: 9 }, (_, i) =>
    P.tor([0.055, 0.008, 8, 24], { key: "coil" + i, at: [0, 0.62 + (i / 8) * stretch * 0.4, 0], rot: [Math.PI / 2, 0, 0], kind: "steel" })
  );
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.52, 0.05, 0.34], { at: [0, 0.025, 0], kind: "darkWood" }),
    P.cyl([0.025, 0.03, 1.15, 20], { at: [-0.2, 0.6, 0], kind: "steel" }),
    P.cyl([0.02, 0.02, 0.36, 16], { at: [-0.03, 1.16, 0], rot: [0, 0, Math.PI / 2], kind: "steel" }),
    ...coils,
    P.cyl([0.004, 0.004, 0.12, 8], { at: [0, 0.56, 0], kind: "steel" }),
    P.sph([0.085, 20, 16], { at: [0, 0.5 - stretch * 0.05, 0], kind: "chrome" }),
    P.box([0.04, 0.6, 0.02], { at: [0.18, 0.42, 0.05], kind: "ivory" }),
    Array.from({ length: 7 }, (_, i) =>
      P.box([0.03, 0.004, 0.006], { key: "sc" + i, at: [0.16, 0.2 + i * 0.075, 0.062], kind: "black" })
    )
  );
}

export const Component = SpringOscillator;
export default SpringOscillator;
