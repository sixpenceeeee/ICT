import { P, grp } from "../../_shared/lab-kit.js";

export function MagdeburgHemispheres({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, separated = 0.15, pumped = true, ...rest }) {
  const gap = Math.max(0, Math.min(0.6, separated));
  const r = 0.22;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.3, 0.32, 0.04, 40], { at: [0, 0.02, 0], kind: "darkWood" }),
    grp(
      { position: [-gap / 2, 0.28, 0] },
      P.sph([r, 40, 26, 0, Math.PI * 2, 0, Math.PI / 2], { rot: [0, 0, Math.PI / 2], kind: "brass" }),
      P.tor([r * 0.98, 0.016, 10, 44], { at: [0.02, 0, 0], rot: [0, Math.PI / 2, 0], kind: "brass" }),
      P.tor([0.06, 0.014, 8, 24], { at: [-0.16, 0, 0], rot: [0, Math.PI / 2, 0], kind: "brass" })
    ),
    grp(
      { position: [gap / 2, 0.28, 0] },
      P.sph([r, 40, 26, 0, Math.PI * 2, 0, Math.PI / 2], { rot: [0, 0, -Math.PI / 2], kind: "brass" }),
      P.tor([r * 0.98, 0.016, 10, 44], { at: [-0.02, 0, 0], rot: [0, Math.PI / 2, 0], kind: "brass" }),
      P.tor([0.06, 0.014, 8, 24], { at: [0.16, 0, 0], rot: [0, Math.PI / 2, 0], kind: "brass" })
    ),
    pumped && P.cyl([0.02, 0.02, 0.1, 12], { at: [0, 0.5, 0], kind: "brass" }),
    pumped && P.tor([0.05, 0.01, 8, 24], { at: [0.06, 0.56, 0], rot: [Math.PI / 2, 0.4, 0], kind: "rubber" }),
    P.cyl([0.024, 0.024, 0.18, 12], { at: [-0.42, 0.18, 0], rot: [0, 0, Math.PI / 2], kind: "steel" })
  );
}

export const Component = MagdeburgHemispheres;
export default MagdeburgHemispheres;
