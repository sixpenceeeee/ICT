import { P, grp } from "../../_shared/lab-kit.js";

export function Hydrometer({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, density = 1.1, ...rest }) {
  const sink = Math.max(0, Math.min(1, (density - 0.8) / 0.6));
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.2, 0.2, 0.9, 40, 1, true], { at: [0, 0.45, 0], kind: "glass" }),
    P.disc([0.195, 40], { at: [0, 0.005, 0], rot: [-Math.PI / 2, 0, 0], kind: "glass" }),
    P.cyl([0.18, 0.18, 0.62, 40], { at: [0, 0.32, 0], kind: "water" }),
    grp(
      { position: [0, 0.5 + sink * 0.18, 0] },
      P.sph([0.075, 24, 18], { at: [0, -0.12, 0], kind: "glass" }),
      P.cyl([0.03, 0.03, 0.4, 20], { at: [0, 0.12, 0], kind: "glass" }),
      P.cyl([0.032, 0.032, 0.26, 20], { at: [0, 0.16, 0], kind: "ivory" }),
      Array.from({ length: 9 }, (_, i) =>
        P.box([0.05, 0.004, 0.006], { key: "hs" + i, at: [0.0, 0.05 + i * 0.028, 0.033], kind: "black" })
      ),
      Array.from({ length: 12 }, (_, i) =>
        P.sph([0.012, 8, 6], { key: "shot" + i, at: [Math.cos(i) * 0.03, -0.16 + (i % 3) * 0.015, Math.sin(i) * 0.03], kind: "steel" })
      )
    ),
    P.tor([0.2, 0.012, 8, 40], { at: [0, 0.9, 0], rot: [Math.PI / 2, 0, 0], kind: "glass" })
  );
}

export const Component = Hydrometer;
export default Hydrometer;
