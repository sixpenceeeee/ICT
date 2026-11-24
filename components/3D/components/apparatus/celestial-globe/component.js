import { P, grp } from "../../_shared/lab-kit.js";

export function CelestialGlobe({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, tilt = 0.4, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.3, 0.34, 0.04, 40], { at: [0, 0.02, 0], kind: "darkWood" }),
    P.cyl([0.03, 0.04, 0.2, 16], { at: [0, 0.14, 0], kind: "brass" }),
    P.tor([0.46, 0.018, 10, 64], { at: [0, 0.6, 0], rot: [0, 0, 0], kind: "brass" }),
    P.tor([0.44, 0.012, 8, 64], { at: [0, 0.6, 0], rot: [Math.PI / 2, 0, 0], kind: "brass", opacity: 0.8 }),
    grp(
      { position: [0, 0.6, 0], rotation: [0, 0, tilt] },
      P.sph([0.34, 40, 28], { kind: "water", color: "#2c4f86" }),
      P.sph([0.345, 20, 14, 0, Math.PI * 2, 0, Math.PI], { kind: "film", opacity: 0.2 }),
      [0, 0.18, -0.18, 0.3, -0.3].map((y, i) => {
        const r = Math.sqrt(Math.max(0.02, 0.34 * 0.34 - y * y));
        return P.tor([r, 0.003, 6, 48], { key: "gl" + i, at: [0, y, 0], rot: [Math.PI / 2, 0, 0], kind: "ivory", opacity: 0.35 });
      }),
      Array.from({ length: 12 }, (_, i) =>
        P.sph([0.012, 8, 6], {
          key: "star" + i,
          at: [Math.sin(i * 2.3) * 0.32, Math.cos(i * 1.7) * 0.3, Math.sin(i * 3.1) * 0.3],
          kind: "bulbOn",
          opacity: 0.8,
        })
      ),
      P.cyl([0.012, 0.012, 0.76, 10], { at: [0, 0, 0], rot: [0, 0, Math.PI / 2], kind: "brass" })
    ),
    P.cyl([0.03, 0.03, 0.16, 12], { at: [0, 0.38, 0], kind: "brass" }),
    P.box([0.2, 0.02, 0.06], { at: [0, 0.05, 0.28], kind: "ivory" })
  );
}

export const Component = CelestialGlobe;
export default CelestialGlobe;
