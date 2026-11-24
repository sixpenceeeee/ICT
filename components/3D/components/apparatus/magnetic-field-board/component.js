import { P, grp } from "../../_shared/lab-kit.js";

export function MagneticFieldBoard({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, pattern = "bar", showFilings = true, ...rest }) {
  const arcs = [];
  if (showFilings) {
    const horseshoe = pattern === "horseshoe";
    const seeds = [
      [0.1, 0.055],
      [0.18, 0.07],
      [0.26, 0.085],
      [0.34, 0.1],
    ];
    seeds.forEach(([reach, lift], si) => {
      [-1, 1].forEach((side) => {
        for (let i = 0; i <= 26; i++) {
          const t = i / 26;
          const x = horseshoe ? -0.26 + t * 0.52 : -0.3 + t * 0.6;
          const y = horseshoe ? 0.02 + side * lift * Math.sin(Math.PI * t) : side * (lift + reach * 0.4) * Math.sin(Math.PI * t);
          arcs.push(P.sph([0.008, 6, 5], { key: `f${si}-${side}-${i}`, at: [x, 0.035, y], kind: "darkIron" }));
        }
      });
    });
  }
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([1.0, 0.03, 0.66], { at: [0, 0.015, 0], kind: "white" }),
    P.box([1.0, 0.012, 0.66], { at: [0, 0.036, 0], kind: "ivory", opacity: 0.5 }),
    ...arcs,
    pattern === "bar"
      ? grp(
          { position: [0, 0.06, 0] },
          P.box([0.34, 0.05, 0.11], { at: [-0.14, 0, 0], kind: "red" }),
          P.box([0.34, 0.05, 0.11], { at: [0.14, 0, 0], kind: "blue" }),
          P.box([0.02, 0.052, 0.112], { at: [0, 0, 0], kind: "white" })
        )
      : grp(
          { position: [0, 0.06, 0] },
          P.tor([0.17, 0.035, 12, 32, Math.PI], { at: [0, 0.03, 0], kind: "iron" }),
          P.box([0.07, 0.06, 0.07], { at: [-0.17, 0.005, 0], kind: "red" }),
          P.box([0.07, 0.06, 0.07], { at: [0.17, 0.005, 0], kind: "blue" })
        )
  );
}

export const Component = MagneticFieldBoard;
export default MagneticFieldBoard;
