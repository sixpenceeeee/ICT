import { P, grp } from "../../_shared/lab-kit.js";

const PLANETS = [
  { r: 0.28, size: 0.042, kind: "sand", tilt: 0.02 },
  { r: 0.38, size: 0.06, kind: "yellow", tilt: 0.05 },
  { r: 0.5, size: 0.065, kind: "water", tilt: 0.03 },
  { r: 0.62, size: 0.05, kind: "orange", tilt: 0.06 },
  { r: 0.78, size: 0.1, kind: "wood", tilt: 0.04 },
  { r: 0.94, size: 0.088, kind: "sand", tilt: 0.05 },
  { r: 1.08, size: 0.07, kind: "water", tilt: 0.07 },
  { r: 1.22, size: 0.066, kind: "blue", tilt: 0.06 },
];

export function SolarSystem({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, spread = 1, ...rest }) {
  const k = Math.max(0.5, Math.min(1.4, spread));
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([1.12 * k, 1.16 * k, 0.04, 64], { at: [0, 0.02, 0], kind: "darkIron" }),
    P.sph([0.16, 40, 28], { at: [0, 0.42, 0], kind: "bulbOn", color: "#ffcf5c" }),
    P.sph([0.19, 24, 16], { at: [0, 0.42, 0], kind: "orange", opacity: 0.18 }),
    grp(
      { rotation: [-0.2, 0, 0] },
      PLANETS.map((p, i) => {
        const a = (i / PLANETS.length) * Math.PI * 2 + 0.4;
        const r = p.r * k;
        return grp(
          { key: "orbit" + i },
          P.tor([r, 0.006, 6, 72], { at: [0, 0.42, 0], rot: [Math.PI / 2, 0, 0], kind: "steel", opacity: 0.75 }),
          P.cyl([0.006, 0.006, r, 8], { at: [Math.cos(a) * r * 0.5, 0.42, Math.sin(a) * r * 0.5], rot: [0, -a, Math.PI / 2], kind: "brass", opacity: 0.5 }),
          P.sph([p.size, 24, 18], { at: [Math.cos(a) * r, 0.42, Math.sin(a) * r], kind: p.kind }),
          i === 4 && P.tor([p.size * 1.9, 0.008, 6, 32], { at: [Math.cos(a) * r, 0.42, Math.sin(a) * r], rot: [Math.PI / 2 + p.tilt, 0.4, 0], kind: "sand", opacity: 0.7 })
        );
      })
    ),
    P.cyl([0.03, 0.04, 0.4, 16], { at: [0, 0.22, 0], kind: "brass" }),
    P.box([0.3, 0.02, 0.08], { at: [0, 0.05, 1.32 * k], kind: "ivory" })
  );
}

export const Component = SolarSystem;
export default SolarSystem;
