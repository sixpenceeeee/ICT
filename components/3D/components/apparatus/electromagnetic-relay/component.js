import { P, grp } from "../../_shared/lab-kit.js";

export function ElectromagneticRelay({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, energized = true, ...rest }) {
  const pull = energized ? 0.03 : 0;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.46, 0.04, 0.3], { at: [0, 0.02, 0], kind: "bakelite" }),
    P.cyl([0.06, 0.06, 0.18, 24], { at: [-0.1, 0.13, 0], rot: [0, 0, Math.PI / 2], kind: "copper" }),
    P.cyl([0.03, 0.03, 0.22, 16], { at: [-0.1, 0.13, 0], rot: [0, 0, Math.PI / 2], kind: "darkIron" }),
    P.box([0.1, 0.015, 0.05], { at: [0.03 - pull, 0.2, 0], kind: "steel" }),
    P.box([0.015, 0.1, 0.05], { at: [0.07 - pull, 0.15, 0], kind: "steel" }),
    Array.from({ length: 3 }, (_, i) =>
      P.tor([0.028, 0.004, 6, 16], { key: "spring" + i, at: [0.18, 0.09 + i * 0.02, 0], rot: [Math.PI / 2, 0, 0], kind: "steel" })
    ),
    P.box([0.02, 0.09, 0.03], { at: [0.16, 0.14, 0.05], kind: "brass" }),
    P.box([0.02, 0.09, 0.03], { at: [0.16, 0.14, -0.05], kind: "brass" }),
    P.box([0.02, 0.06, 0.03], { at: [-0.02, 0.16, 0.06], kind: "brass" }),
    P.box([0.2, 0.008, 0.24], { at: [0.02, 0.24, 0], kind: "glass", opacity: 0.35 }),
    P.cyl([0.016, 0.016, 0.06, 12], { at: [-0.2, 0.06, 0.1], rot: [Math.PI / 2, 0, 0], kind: "red" }),
    P.cyl([0.016, 0.016, 0.06, 12], { at: [-0.2, 0.06, -0.1], rot: [Math.PI / 2, 0, 0], kind: "black" }),
    energized && P.sph([0.012, 10, 8], { at: [0.22, 0.16, 0.1], kind: "green" })
  );
}

export const Component = ElectromagneticRelay;
export default ElectromagneticRelay;
