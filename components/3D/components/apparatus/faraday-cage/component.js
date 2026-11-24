import { P, grp } from "../../_shared/lab-kit.js";

export function FaradayCage({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, covered = true, ...rest }) {
  const bars = [];
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    bars.push(P.box([0.012, 0.42, 0.012], { key: "bar" + i, at: [Math.sin(a) * 0.22, 0.24, Math.cos(a) * 0.22], kind: "steel" }));
  }
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.3, 0.32, 0.04, 40], { at: [0, 0.02, 0], kind: "ivory" }),
    ...bars,
    P.tor([0.22, 0.008, 6, 40], { at: [0, 0.03, 0], rot: [Math.PI / 2, 0, 0], kind: "steel" }),
    covered && P.tor([0.22, 0.008, 6, 40], { at: [0, 0.45, 0], rot: [Math.PI / 2, 0, 0], kind: "steel" }),
    covered && Array.from({ length: 5 }, (_, i) =>
      P.box([0.44, 0.008, 0.008], { key: "top" + i, at: [0, 0.45, -0.16 + i * 0.08], kind: "steel" })
    ),
    P.cyl([0.06, 0.06, 0.02, 24], { at: [0, 0.03, 0], kind: "brass" }),
    P.cyl([0.006, 0.006, 0.2, 10], { at: [0, 0.13, 0], kind: "brass" }),
    P.sph([0.03, 16, 12], { at: [0, 0.24, 0], kind: "brass" }),
    P.box([0.01, 0.08, 0.002], { at: [0, 0.12, 0], rot: [0, 0, 0.25], kind: "gold" }),
    P.box([0.01, 0.08, 0.002], { at: [0, 0.12, 0], rot: [0, 0, -0.25], kind: "gold" }),
    P.cyl([0.004, 0.004, 0.32, 8], { at: [0.3, 0.2, 0], rot: [0, 0, Math.PI / 2], kind: "copper" }),
    P.sph([0.018, 12, 10], { at: [0.46, 0.2, 0], kind: "copper" })
  );
}

export const Component = FaradayCage;
export default FaradayCage;
