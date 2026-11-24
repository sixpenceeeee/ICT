import { P, grp } from "../../_shared/lab-kit.js";

export function OilFilmTray({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, spread = 0.5, dropped = true, ...rest }) {
  const r = 0.08 + Math.max(0, Math.min(1, spread)) * 0.18;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.8, 0.03, 0.6], { at: [0, 0.015, 0], kind: "ivory" }),
    P.box([0.7, 0.06, 0.02], { at: [0, 0.06, 0.24], kind: "glass" }),
    P.box([0.7, 0.06, 0.02], { at: [0, 0.06, -0.24], kind: "glass" }),
    P.box([0.02, 0.06, 0.5], { at: [0.34, 0.06, 0], kind: "glass" }),
    P.box([0.02, 0.06, 0.5], { at: [-0.34, 0.06, 0], kind: "glass" }),
    P.box([0.68, 0.02, 0.46], { at: [0, 0.03, 0], kind: "water", opacity: 0.55 }),
    P.box([0.66, 0.004, 0.44], { at: [0, 0.046, 0], kind: "white", opacity: 0.55 }),
    dropped && P.disc([r, 40], { at: [0, 0.05, 0], rot: [-Math.PI / 2, 0, 0], kind: "film", opacity: 0.35 }),
    dropped && P.tor([r, 0.004, 6, 40], { at: [0, 0.051, 0], rot: [Math.PI / 2, 0, 0], kind: "yellow", opacity: 0.5 }),
    P.box([0.12, 0.12, 0.006], { at: [0.24, 0.08, 0.16], rot: [-Math.PI / 2, 0, 0.3], kind: "ivory" }),
    Array.from({ length: 5 }, (_, i) =>
      P.box([0.1, 0.002, 0.002], { key: "gr" + i, at: [0.24, 0.085, 0.12 + i * 0.02], rot: [-Math.PI / 2, 0, 0.3], kind: "black", opacity: 0.5 })
    ),
    grp(
      { position: [-0.28, 0.16, -0.16] },
      P.cyl([0.03, 0.03, 0.06, 18], { kind: "glass" }),
      P.cone([0.03, 0.06, 18], { at: [0, -0.06, 0], rot: [Math.PI, 0, 0], kind: "glass" }),
      P.sph([0.03, 16, 12], { at: [0, 0.05, 0], kind: "rubber" })
    )
  );
}

export const Component = OilFilmTray;
export default OilFilmTray;
